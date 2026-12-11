const test = require('node:test')
const assert = require('node:assert/strict')
const { createApp } = require('../src/app')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startDashboardTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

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
    async listCourses() {
      return [
        { id: 'c1', title: 'Computer Basics & AI', category: 'Office & Basics' },
        { id: 'c2', title: 'Tally Prime with GST', category: 'Accounting & Tally' },
      ]
    },
  }
  const studentModel = {
    async listStudents() {
      return [
        { id: 's1', studentId: 'SCA-2026-0001', name: 'Asha', course: 'Tally Prime with GST', isActive: true },
        { id: 's2', studentId: 'SCA-2026-0002', name: 'Ravi', course: 'Tally Prime with GST', isActive: false },
      ]
    },
  }
  const materialModel = {
    async listMaterials() {
      return [{ id: 'm1', title: 'GST Notes', category: 'Notes', course: 'Tally Prime with GST' }]
    },
  }
  const videoModel = {
    async listVideos() {
      return [{ id: 'v1', title: 'Intro Reel', section: 'Studio' }]
    },
  }
  const galleryModel = {
    async listPhotos() {
      return [{ id: 'g1', title: 'Lab Batch', category: 'Computer Lab' }]
    },
  }
  const certificateModel = {
    async listCertificates() {
      return [{ id: 'cert1', certificateNo: 'SCA-CERT-2026-0001', studentId: 'SCA-2026-0001', studentName: 'Asha', course: 'Tally Prime with GST' }]
    },
  }

  const { app } = createApp({
    adminEmail: 'admin@Smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
    courseModel,
    studentModel,
    materialModel,
    videoModel,
    galleryModel,
    certificateModel,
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

test('GET /api/v1/admin/dashboard regulates totals, pie chart breakdowns, and recent items', async () => {
  const ctx = await startDashboardTestServer()
  try {
    const unauth = await fetch(`${ctx.baseUrl}/api/v1/admin/dashboard`)
    assert.equal(unauth.status, 401)

    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@Smart.test', password: 'AdminPassword@123' }),
    })
    const { token } = await loginRes.json()

    const dashRes = await fetch(`${ctx.baseUrl}/api/v1/admin/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    assert.equal(dashRes.status, 200)
    const body = await dashRes.json()

    assert.equal(body.totals.courses, 2)
    assert.equal(body.totals.students, 2)
    assert.equal(body.totals.activeStudents, 1)
    assert.equal(body.totals.inactiveStudents, 1)
    assert.equal(body.totals.materials, 1)
    assert.equal(body.totals.videos, 1)
    assert.equal(body.totals.gallery, 1)
    assert.equal(body.totals.certificates, 1)

    assert.equal(body.charts.contentDistribution.length, 6)
    assert.equal(body.charts.studentsByCourse[0].label, 'Tally Prime with GST')
    assert.equal(body.charts.studentsByCourse[0].value, 2)
    assert.equal(body.recent.courses.length, 2)
  } finally {
    await ctx.close()
  }
})
