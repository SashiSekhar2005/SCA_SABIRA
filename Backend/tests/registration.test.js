const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { Registration } = require('../src/models/Registration')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startRegistrationTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

  const registrations = []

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

  const registrationModel = {
    async createRegistration(data) {
      const regNo = `REG-2026-${String(registrations.length + 1).padStart(4, '0')}`
      const item = {
        id: `reg-${registrations.length + 1}`,
        registrationNo: regNo,
        fullName: `${data.title} ${data.firstName} ${data.lastName}`,
        ...data,
        paymentReceiptNo: `RCPT-2026-${String(registrations.length + 1).padStart(4, '0')}`,
        paymentStatus: 'Pending',
        status: 'Pending',
        eraUserId: '',
        eraPassword: '',
        admitCardReady: false,
        certificateReady: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      registrations.unshift(item)
      return item
    },
    async listRegistrations() {
      return [...registrations]
    },
    async findById(id) {
      return registrations.find((r) => r.id === id) || null
    },
    async findByLookup({ registrationNo, dobOrMobile }) {
      const reg = String(registrationNo || '').trim().toUpperCase()
      const check = String(dobOrMobile || '').trim()
      return (
        registrations.find(
          (r) => r.registrationNo === reg && (r.dob === check || r.mobile === check)
        ) || null
      )
    },
    async updateRegistration(id, data) {
      const idx = registrations.findIndex((r) => r.id === id)
      if (idx === -1) return null
      registrations[idx] = { ...registrations[idx], ...data, updatedAt: new Date().toISOString() }
      return registrations[idx]
    },
    async deleteRegistration(id) {
      const idx = registrations.findIndex((r) => r.id === id)
      if (idx === -1) return null
      return registrations.splice(idx, 1)[0]
    },
  }

  const cloudinaryService = {
    isConfigured: () => true,
    async uploadBuffer(_buffer, { folder, resourceType }) {
      const rand = crypto.randomBytes(4).toString('hex')
      return {
        url: `https://res.cloudinary.com/demo/${resourceType}/upload/${folder}/${rand}`,
        publicId: `${folder}/${rand}`,
      }
    },
    async deleteAsset() {
      return { result: 'ok' }
    },
  }

  const sentEmails = []
  const mailerService = {
    isConfigured: () => true,
    async sendRegistrationSubmittedEmail({ registration }) {
      sentEmails.push({ type: 'submitted', to: registration.email, status: registration.status || 'Pending' })
      return { sent: true, to: registration.email }
    },
    async sendRegistrationStatusEmail({ registration }) {
      sentEmails.push({ type: 'status', to: registration.email, status: registration.status })
      return { sent: true, to: registration.email }
    },
  }

  const students = []
  const studentModel = {
    async findByRegistrationNo(registrationNo) {
      return students.find((s) => s.registrationNo === registrationNo) || null
    },
    async findByEmail(email) {
      return students.find((s) => s.email === email) || null
    },
    async createStudent(data) {
      const item = {
        id: `stu-${students.length + 1}`,
        studentId: `SCA-2026-000${students.length + 1}`,
        ...data,
        source: data.source === 'registration' ? 'registration' : 'admin',
      }
      students.push(item)
      return item
    },
    async updateStudent(id, updates) {
      const idx = students.findIndex((s) => s.id === id)
      if (idx === -1) return null
      students[idx] = { ...students[idx], ...updates }
      return students[idx]
    },
  }

  const { app } = createApp({
    adminEmail: 'admin@smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
    registrationModel,
    studentModel,
    cloudinaryService,
    mailerService,
  })

  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address()
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        sentEmails,
        close: () => new Promise((done) => server.close(done)),
      })
    })
  })
}

test('Mongoose Registration model uses registrations collection', () => {
  assert.equal(Registration.collection.collectionName, 'registrations')
})

test('student submits registration with photo/signature/aadhaar, admin updates Era/AdmitCard/Certificate, student checks status', async () => {
  const ctx = await startRegistrationTestServer()
  try {
    const fd = new FormData()
    fd.append('title', 'Mr')
    fd.append('firstName', 'Rahul')
    fd.append('middleName', 'Kumar')
    fd.append('lastName', 'Sahoo')
    fd.append('aadhaarName', 'Rahul Kumar Sahoo')
    fd.append('dob', '2004-05-12')
    fd.append('fatherName', 'Mahesh Sahoo')
    fd.append('motherName', 'Sita Sahoo')
    fd.append('gender', 'Male')
    fd.append('at', 'Sabira')
    fd.append('po', 'Sabira')
    fd.append('ps', 'Soro')
    fd.append('dist', 'Balasore')
    fd.append('pin', '756045')
    fd.append('mobile', '9876543210')
    fd.append('email', 'rahul@example.com')
    fd.append('course', 'OSCIT - 3 Months')
    fd.append('paymentMethod', 'UPI / QR Code')
    fd.append('paymentAmount', '3500')
    fd.append('transactionId', 'UPI123456')
    fd.append('photo', new Blob([Buffer.from('img')], { type: 'image/jpeg' }), 'photo.jpg')
    fd.append('signature', new Blob([Buffer.from('sig')], { type: 'image/png' }), 'sig.png')
    fd.append('aadhaar', new Blob([Buffer.from('aadhaar')], { type: 'image/jpeg' }), 'aadhaar.jpg')

    const createRes = await fetch(`${ctx.baseUrl}/api/v1/registrations`, {
      method: 'POST',
      body: fd,
    })
    assert.equal(createRes.status, 201)
    const { registration } = await createRes.json()
    assert.equal(registration.registrationNo, 'REG-2026-0001')
    assert.ok(registration.photoUrl.includes('res.cloudinary.com'))
    assert.ok(registration.signatureUrl.includes('res.cloudinary.com'))
    assert.ok(registration.aadhaarUrl.includes('res.cloudinary.com'))

    // Admin logs in and assigns Era ID, Admit Card, Payment Paid
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@smart.test', password: 'AdminPassword@123' }),
    })
    const { token } = await loginRes.json()

    const updateRes = await fetch(`${ctx.baseUrl}/api/v1/registrations/${registration.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        status: 'Approved',
        paymentStatus: 'Paid',
        eraUserId: 'ERA2026001',
        eraPassword: 'EraPass@123',
        admitCardReady: true,
        rollNumber: 'SCA-ROLL-01',
        examDate: '2026-12-25',
      }),
    })
    assert.equal(updateRes.status, 200)

    // Public check status lookup
    const statusRes = await fetch(
      `${ctx.baseUrl}/api/v1/registrations/status?registrationNo=REG-2026-0001&dobOrMobile=9876543210`
    )
    assert.equal(statusRes.status, 200)
    const statusBody = await statusRes.json()
    assert.equal(statusBody.registration.status, 'Approved')
    assert.equal(statusBody.registration.eraUserId, 'ERA2026001')
    assert.equal(statusBody.registration.admitCardReady, true)
    assert.equal(statusBody.registration.paymentStatus, 'Paid')
    assert.equal(ctx.sentEmails.length, 2)
    assert.equal(ctx.sentEmails[0].type, 'submitted')
    assert.equal(ctx.sentEmails[0].status, 'Pending')
    assert.equal(ctx.sentEmails[1].type, 'status')
    assert.equal(ctx.sentEmails[1].status, 'Approved')
  } finally {
    await ctx.close()
  }
})
