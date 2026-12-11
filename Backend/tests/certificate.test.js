const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { Certificate } = require('../src/models/Certificate')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startCertificateTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

  const students = [
    {
      id: 'stu-1',
      studentId: 'SCA-2026-0001',
      name: 'Suman',
      course: 'Computer Basics & AI',
      batch: 'Morning 9 AM',
      passwordHash: hashPassword('StudentPass@123'),
      role: 'student',
      isActive: true,
      tokenVersion: 1,
    },
  ]

  const certificates = []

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

  const studentModel = {
    async findById(id) {
      return students.find((s) => s.id === id) || null
    },
    async verifyCredentials(identifier, password) {
      const found = students.find((s) => s.studentId === identifier.trim().toUpperCase())
      if (!found || !verifyPassword(password, found.passwordHash)) return null
      return found
    },
  }

  const certificateModel = {
    async createCertificate(data) {
      const item = {
        id: `cert-${certificates.length + 1}`,
        certificateNo: data.certificateNo || `SCA-CERT-2026-000${certificates.length + 1}`,
        ...data,
      }
      certificates.push(item)
      return item
    },
    async listCertificates({ studentId, course } = {}) {
      return certificates.filter(
        (c) => (!studentId || c.studentId === studentId) && (!course || c.course === course)
      )
    },
    async findById(id) {
      return certificates.find((c) => c.id === id) || null
    },
    async updateCertificate(id, data) {
      const idx = certificates.findIndex((c) => c.id === id)
      if (idx === -1) return null
      certificates[idx] = { ...certificates[idx], ...data }
      return certificates[idx]
    },
    async deleteCertificate(id) {
      const idx = certificates.findIndex((c) => c.id === id)
      if (idx === -1) return null
      return certificates.splice(idx, 1)[0]
    },
  }

  const cloudinaryService = {
    isConfigured: () => true,
    async uploadBuffer(_buffer, { folder, resourceType }) {
      const rand = crypto.randomBytes(4).toString('hex')
      return {
        url: `https://res.cloudinary.com/demo/${resourceType}/upload/${folder}/${rand}.pdf`,
        publicId: `${folder}/${rand}`,
        resourceType,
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
    studentModel,
    certificateModel,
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

test('Mongoose Certificate model uses certificates collection', () => {
  assert.equal(Certificate.collection.collectionName, 'certificates')
})

test('admin uploads certificates and logged-in student only receives their own certificate', async () => {
  const ctx = await startCertificateTestServer()
  try {
    const adminLogin = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@Smart.test', password: 'AdminPassword@123' }),
    })
    const { token: adminToken } = await adminLogin.json()

    const uploadCert = async (studentId, studentName, course) => {
      const fd = new FormData()
      fd.append('studentId', studentId)
      fd.append('studentName', studentName)
      fd.append('course', course)
      fd.append('grade', 'A+')
      fd.append('issueDate', '2026-12-01')
      fd.append(
        'file',
        new Blob(['%PDF-1.4 cert'], { type: 'application/pdf' }),
        'certificate.pdf'
      )
      return fetch(`${ctx.baseUrl}/api/v1/certificates`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: fd,
      })
    }

    const r1 = await uploadCert('SCA-2026-0001', 'Suman', 'Computer Basics & AI')
    const r2 = await uploadCert('SCA-2026-0002', 'Ravi', 'Tally Prime with GST')
    assert.equal(r1.status, 201)
    assert.equal(r2.status, 201)

    // Student logs in and fetches certificates — ONLY SCA-2026-0001 is returned
    const stuLogin = await fetch(`${ctx.baseUrl}/api/v1/auth/student/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId: 'SCA-2026-0001', password: 'StudentPass@123' }),
    })
    const { token: stuToken } = await stuLogin.json()

    const stuCertsRes = await fetch(`${ctx.baseUrl}/api/v1/certificates`, {
      headers: { Authorization: `Bearer ${stuToken}` },
    })
    assert.equal(stuCertsRes.status, 200)
    const stuCertsBody = await stuCertsRes.json()
    assert.equal(stuCertsBody.certificates.length, 1)
    assert.equal(stuCertsBody.certificates[0].studentId, 'SCA-2026-0001')
    assert.equal(stuCertsBody.certificates[0].grade, 'A+')
  } finally {
    await ctx.close()
  }
})
