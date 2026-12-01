const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { Course } = require('../src/models/Course')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startCourseTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@Smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

  const courses = []
  const materials = []

  const adminModel = {
    async getAdmin() {
      return { ...adminDoc }
    },
    async verifyCredentials(email, password) {
      if (email.trim().toLowerCase() !== adminDoc.email) return null
      if (!verifyPassword(password, adminDoc.passwordHash)) return null
      return { ...adminDoc }
    },
  }

  const courseModel = {
    async createCourse(data) {
      const item = { id: `crs-${courses.length + 1}`, ...data }
      courses.push(item)
      return item
    },
    async listCourses({ category, featured } = {}) {
      return courses.filter(
        (c) =>
          (!category || category === 'All Courses' || c.category === category) &&
          (featured === undefined || c.featured === featured)
      )
    },
    async findById(id) {
      return courses.find((c) => c.id === id) || null
    },
    async deleteCourse(id) {
      const idx = courses.findIndex((c) => c.id === id)
      if (idx === -1) return null
      return courses.splice(idx, 1)[0]
    },
  }

  const materialModel = {
    async createMaterial(data) {
      const item = { id: `mat-${materials.length + 1}`, ...data }
      materials.push(item)
      return item
    },
    async listMaterials({ courseId, course, category } = {}) {
      return materials.filter(
        (m) =>
          (!courseId || m.courseId === courseId) &&
          (!course || m.course === course) &&
          (!category || m.category === category)
      )
    },
    async findById(id) {
      return materials.find((m) => m.id === id) || null
    },
    async deleteMaterial(id) {
      const idx = materials.findIndex((m) => m.id === id)
      if (idx === -1) return null
      return materials.splice(idx, 1)[0]
    },
  }

  const cloudinaryService = {
    isConfigured: () => true,
    async uploadBuffer(_buffer, { folder, resourceType }) {
      const rand = crypto.randomBytes(4).toString('hex')
      return {
        url: `https://res.cloudinary.com/demo/${resourceType}/upload/${folder}/${rand}`,
        publicId: `${folder}/${rand}`,
        resourceType,
        format: resourceType === 'image' ? 'png' : 'pdf',
        bytes: 2048,
      }
    },
    async deleteAsset() {
      return { result: 'ok' }
    },
  }

  const { app } = createApp({
    adminEmail: 'admin@Smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
    courseModel,
    materialModel,
    cloudinaryService,
  })

  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address()
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done)),
      })
    })
  })
}

test('Mongoose Course model uses courses collection', () => {
  assert.equal(Course.collection.collectionName, 'courses')
})

test('admin creates course with Cloudinary image and attaches PDF study material under courseId', async () => {
  const ctx = await startCourseTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@Smart.test', password: 'AdminPassword@123' }),
    })
    const { token } = await loginRes.json()

    // 1. Create course with image
    const courseForm = new FormData()
    courseForm.append('title', 'Python with AI')
    courseForm.append('category', 'Web & Programming')
    courseForm.append('duration', '4 months')
    courseForm.append('level', 'Career Track')
    courseForm.append('mode', 'Classroom / Online')
    courseForm.append('price', '₹9,500')
    courseForm.append('description', 'Hands-on Python & AI workflows.')
    courseForm.append('highlights', 'Python basics\nAPIs & Automation\nMini AI project')
    courseForm.append(
      'image',
      new Blob(['fake-png'], { type: 'image/png' }),
      'python-course.png'
    )

    const createCourseRes = await fetch(`${ctx.baseUrl}/api/v1/courses`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: courseForm,
    })
    assert.equal(createCourseRes.status, 201)
    const { course } = await createCourseRes.json()
    assert.equal(course.title, 'Python with AI')
    assert.ok(course.imageUrl.includes('res.cloudinary.com'))
    assert.equal(course.highlights.length, 3)

    // 2. Upload PDF study material linked to courseId
    const matForm = new FormData()
    matForm.append('title', 'Python Module 1 PDF')
    matForm.append('courseId', course.id)
    matForm.append('category', 'Notes')
    matForm.append(
      'file',
      new Blob(['%PDF-1.4 python notes'], { type: 'application/pdf' }),
      'module-1.pdf'
    )

    const uploadMatRes = await fetch(`${ctx.baseUrl}/api/v1/materials`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: matForm,
    })
    assert.equal(uploadMatRes.status, 201)
    const { material } = await uploadMatRes.json()
    assert.equal(material.courseId, course.id)
    assert.equal(material.course, 'Python with AI')

    // 3. Public GET /api/v1/courses/:id returns course + its linked PDF materials
    const detailRes = await fetch(`${ctx.baseUrl}/api/v1/courses/${course.id}`)
    assert.equal(detailRes.status, 200)
    const detailBody = await detailRes.json()
    assert.equal(detailBody.course.id, course.id)
    assert.equal(detailBody.materials.length, 1)
    assert.equal(detailBody.materials[0].title, 'Python Module 1 PDF')
  } finally {
    await ctx.close()
  }
})
