const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startMaterialsTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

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

test('admin attaches PDF study material for a static course and lists it', async () => {
  const ctx = await startMaterialsTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@Smart.test', password: 'AdminPassword@123' }),
    })
    const { token } = await loginRes.json()

    const matForm = new FormData()
    matForm.append('title', 'OS-CIT Module 1 PDF')
    matForm.append('course', 'OS-CIT')
    matForm.append('category', 'Notes')
    matForm.append(
      'file',
      new Blob(['%PDF-1.4 oscit notes'], { type: 'application/pdf' }),
      'module-1.pdf'
    )

    const uploadMatRes = await fetch(`${ctx.baseUrl}/api/v1/materials`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: matForm,
    })
    assert.equal(uploadMatRes.status, 201)
    const { material } = await uploadMatRes.json()
    assert.equal(material.course, 'OS-CIT')

    const listRes = await fetch(`${ctx.baseUrl}/api/v1/materials?course=OS-CIT`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    assert.equal(listRes.status, 200)
    const listBody = await listRes.json()
    assert.equal(listBody.materials.length, 1)
    assert.equal(listBody.materials[0].title, 'OS-CIT Module 1 PDF')
  } finally {
    await ctx.close()
  }
})
