const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { Student } = require('../src/models/Student')
const { StudyMaterial } = require('../src/models/StudyMaterial')
const { Video } = require('../src/models/Video')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function createInMemoryStores({ adminEmail, adminPassword }) {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: adminEmail.trim().toLowerCase(),
    passwordHash: hashPassword(adminPassword),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  const students = []
  const materials = []
  const videos = []

  const adminModel = {
    async seedIfNeeded() {
      return { ...adminDoc }
    },
    async getAdmin() {
      return { ...adminDoc }
    },
    async verifyCredentials(email, password) {
      if (email.trim().toLowerCase() !== adminDoc.email) return null
      if (!verifyPassword(password, adminDoc.passwordHash)) return null
      return { ...adminDoc }
    },
  }

  const studentModel = {
    async createStudent({ studentId, name, email, phone, course, batch, password }) {
      const id = `stu-${students.length + 1}`
      const assignedId = studentId || `SCA-2026-000${students.length + 1}`
      const record = {
        id,
        studentId: assignedId,
        name,
        email: email || null,
        phone: phone || '',
        course,
        batch: batch || 'Regular',
        passwordHash: hashPassword(password),
        role: 'student',
        isActive: true,
        tokenVersion: 1,
      }
      students.push(record)
      const { passwordHash: _ignored, ...safe } = record
      return safe
    },
    async listStudents() {
      return students.map(({ passwordHash: _ignored, ...safe }) => safe)
    },
    async findById(id) {
      const found = students.find((s) => s.id === id)
      if (!found) return null
      const { passwordHash: _ignored, ...safe } = found
      return safe
    },
    async verifyCredentials(identifier, password) {
      const trimmed = identifier.trim()
      const found = students.find(
        (s) => s.studentId === trimmed.toUpperCase() || s.email === trimmed.toLowerCase()
      )
      if (!found || !found.isActive) return null
      if (!verifyPassword(password, found.passwordHash)) return null
      const { passwordHash: _ignored, ...safe } = found
      return safe
    },
    async updateStatus(id, isActive) {
      const found = students.find((s) => s.id === id)
      if (!found) return null
      found.isActive = isActive
      const { passwordHash: _ignored, ...safe } = found
      return safe
    },
    async deleteStudent(id) {
      const idx = students.findIndex((s) => s.id === id)
      if (idx === -1) return null
      const [removed] = students.splice(idx, 1)
      const { passwordHash: _ignored, ...safe } = removed
      return safe
    },
    async revokeTokens(id) {
      const found = students.find((s) => s.id === id)
      if (!found) return null
      found.tokenVersion += 1
      return found
    },
  }

  const materialModel = {
    async createMaterial(data) {
      const item = { id: `mat-${materials.length + 1}`, ...data }
      materials.push(item)
      return item
    },
    async listMaterials({ course, category } = {}) {
      return materials.filter(
        (m) => (!course || m.course === course) && (!category || m.category === category)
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

  const videoModel = {
    async createVideo(data) {
      const item = { id: `vid-${videos.length + 1}`, ...data }
      videos.push(item)
      return item
    },
    async listVideos({ section, category, course } = {}) {
      return videos.filter(
        (v) =>
          (!section || v.section === section) &&
          (!category || v.category === category) &&
          (!course || v.course === course)
      )
    },
    async findById(id) {
      return videos.find((v) => v.id === id) || null
    },
    async deleteVideo(id) {
      const idx = videos.findIndex((v) => v.id === id)
      if (idx === -1) return null
      return videos.splice(idx, 1)[0]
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
        format: resourceType === 'video' ? 'mp4' : 'pdf',
        bytes: 1024,
        duration: resourceType === 'video' ? 125 : undefined,
      }
    },
    async deleteAsset() {
      return { result: 'ok' }
    },
  }

  return { adminModel, studentModel, materialModel, videoModel, cloudinaryService }
}

function startServer() {
  const stores = createInMemoryStores({
    adminEmail: 'admin@Smart.test',
    adminPassword: 'AdminPassword@123',
  })

  const { app } = createApp({
    adminEmail: 'admin@Smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    ...stores,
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

test('Mongoose Student, StudyMaterial, and Video models use expected collections', () => {
  assert.equal(Student.collection.collectionName, 'students')
  assert.equal(StudyMaterial.collection.collectionName, 'studymaterials')
  assert.equal(Video.collection.collectionName, 'videos')
})

test('admin creates student ID, student logs in, and accesses study materials & studio videos', async () => {
  const ctx = await startServer()
  try {
    // 1. Admin logs in
    const adminLoginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@Smart.test', password: 'AdminPassword@123' }),
    })
    assert.equal(adminLoginRes.status, 200)
    const { token: adminToken } = await adminLoginRes.json()

    // 2. Admin creates a student ID
    const createRes = await fetch(`${ctx.baseUrl}/api/v1/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        name: 'Rahul Das',
        course: 'Tally Prime with GST',
        phone: '9876543210',
        password: 'StudentPass@123',
      }),
    })
    assert.equal(createRes.status, 201)
    const { student } = await createRes.json()
    assert.equal(student.studentId, 'SCA-2026-0001')
    assert.equal(student.role, 'student')

    // 3. Student logs in with generated Student ID
    const stuLoginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/student/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: student.studentId,
        password: 'StudentPass@123',
      }),
    })
    assert.equal(stuLoginRes.status, 200)
    const stuLoginBody = await stuLoginRes.json()
    assert.equal(stuLoginBody.user.studentId, 'SCA-2026-0001')
    const studentToken = stuLoginBody.token

    // 4. Student /me works, but Student cannot access admin-only /students
    const meRes = await fetch(`${ctx.baseUrl}/api/v1/auth/student/me`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    })
    assert.equal(meRes.status, 200)

    const forbiddenRes = await fetch(`${ctx.baseUrl}/api/v1/students`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    })
    assert.equal(forbiddenRes.status, 403)

    // 5. Admin uploads study materials (one for student's course, one for another course)
    const matForm = new FormData()
    matForm.append('title', 'Tally GST Ledger Notes')
    matForm.append('course', 'Tally Prime with GST')
    matForm.append('category', 'Notes')
    matForm.append(
      'file',
      new Blob(['%PDF-1.4 sample notes'], { type: 'application/pdf' }),
      'tally-notes.pdf'
    )

    const uploadMatRes = await fetch(`${ctx.baseUrl}/api/v1/materials`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: matForm,
    })
    assert.equal(uploadMatRes.status, 201)
    const { material } = await uploadMatRes.json()
    assert.ok(material.fileUrl.includes('res.cloudinary.com'))

    const otherMatForm = new FormData()
    otherMatForm.append('title', 'Other Course Notes')
    otherMatForm.append('course', 'Computer Basics & AI')
    otherMatForm.append('category', 'Notes')
    otherMatForm.append(
      'file',
      new Blob(['%PDF-1.4 other notes'], { type: 'application/pdf' }),
      'other-notes.pdf'
    )
    const otherUploadRes = await fetch(`${ctx.baseUrl}/api/v1/materials`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: otherMatForm,
    })
    assert.equal(otherUploadRes.status, 201)

    // 6. Student fetches study materials — ONLY their enrolled course is returned
    const stuMaterialsRes = await fetch(`${ctx.baseUrl}/api/v1/materials`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    })
    assert.equal(stuMaterialsRes.status, 200)
    const stuMaterialsBody = await stuMaterialsRes.json()
    assert.equal(stuMaterialsBody.materials.length, 1)
    assert.equal(stuMaterialsBody.materials[0].title, 'Tally GST Ledger Notes')

    // 7. Admin uploads a Studio video + thumbnail to Cloudinary
    const vidForm = new FormData()
    vidForm.append('title', 'Weekly Studio Reel')
    vidForm.append('section', 'Studio')
    vidForm.append('category', 'Creative Studio')
    vidForm.append(
      'video',
      new Blob(['fake-mp4-data'], { type: 'video/mp4' }),
      'reel.mp4'
    )
    vidForm.append(
      'thumbnail',
      new Blob(['fake-jpg-thumb'], { type: 'image/jpeg' }),
      'thumb.jpg'
    )

    const uploadVidRes = await fetch(`${ctx.baseUrl}/api/v1/videos`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: vidForm,
    })
    assert.equal(uploadVidRes.status, 201)
    const { video } = await uploadVidRes.json()
    assert.ok(video.videoUrl.includes('res.cloudinary.com'))
    assert.equal(video.duration, '02:05')

    // 8. Public fetches Studio videos
    const listVidRes = await fetch(`${ctx.baseUrl}/api/v1/videos?section=Studio`)
    assert.equal(listVidRes.status, 200)
    const listVidBody = await listVidRes.json()
    assert.equal(listVidBody.videos.length, 1)
  } finally {
    await ctx.close()
  }
})
