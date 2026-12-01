const test = require('node:test')
const assert = require('node:assert/strict')
const { createApp } = require('../src/app')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startEmailYouTubeTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@Smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

  const sentEmails = []
  const students = []
  const videos = []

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
    async createStudent({ name, email, phone, course, batch, password }) {
      const student = {
        id: `stu-${students.length + 1}`,
        studentId: `SCA-2026-000${students.length + 1}`,
        name,
        email: email || null,
        phone: phone || '',
        course,
        batch: batch || 'Regular',
        role: 'student',
        isActive: true,
        tokenVersion: 1,
      }
      students.push({ ...student, passwordHash: hashPassword(password) })
      return student
    },
  }

  const videoModel = {
    async createVideo(data) {
      const item = { id: `vid-${videos.length + 1}`, ...data }
      videos.push(item)
      return item
    },
    async listVideos({ section } = {}) {
      return videos.filter((v) => !section || v.section === section)
    },
  }

  const mailerService = {
    isConfigured: () => true,
    async sendStudentWelcomeEmail({ student }) {
      sentEmails.push({ type: 'welcome', to: student.email, studentId: student.studentId })
      return { sent: true, to: student.email }
    },
    async sendEnquiryEmail({ name, officialEmail }) {
      sentEmails.push({ type: 'enquiry', to: officialEmail, name })
      return { sent: true, to: officialEmail }
    },
  }

  const { app } = createApp({
    adminEmail: 'admin@Smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
    studentModel,
    videoModel,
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

test('creating student sends welcome email with Student ID and YouTube video generates thumbnail', async () => {
  const ctx = await startEmailYouTubeTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@Smart.test', password: 'AdminPassword@123' }),
    })
    const { token } = await loginRes.json()

    // 1. Register student with email
    const stuRes = await fetch(`${ctx.baseUrl}/api/v1/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: 'Ananya Sen',
        email: 'ananya@example.com',
        course: 'Computer Basics & AI',
        password: 'StudentPass@123',
      }),
    })
    assert.equal(stuRes.status, 201)
    const stuBody = await stuRes.json()
    assert.equal(stuBody.student.studentId, 'SCA-2026-0001')
    assert.equal(stuBody.emailNotification.sent, true)
    assert.equal(ctx.sentEmails.length, 1)
    assert.equal(ctx.sentEmails[0].to, 'ananya@example.com')
    assert.equal(ctx.sentEmails[0].studentId, 'SCA-2026-0001')

    // 2. Add YouTube video URL
    const ytForm = new FormData()
    ytForm.append('title', 'Smart Computer Academy Tour')
    ytForm.append('section', 'Studio')
    ytForm.append('category', 'YouTube Channel')
    ytForm.append('sourceType', 'youtube')
    ytForm.append('youtubeUrl', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ')

    const ytRes = await fetch(`${ctx.baseUrl}/api/v1/videos`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: ytForm,
    })
    assert.equal(ytRes.status, 201)
    const ytBody = await ytRes.json()
    assert.equal(ytBody.video.sourceType, 'youtube')
    assert.equal(ytBody.video.youtubeId, 'dQw4w9WgXcQ')
    assert.equal(
      ytBody.video.thumbnailUrl,
      'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg'
    )

    // 3. Public enquiry sends email to official address
    const enqRes = await fetch(`${ctx.baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Suman',
        phone: '7978322472',
        interest: 'Tally Prime with GST',
        message: 'Interested in morning batch',
      }),
    })
    assert.equal(enqRes.status, 200)
    const enqBody = await enqRes.json()
    assert.equal(enqBody.emailNotification.sent, true)
    assert.equal(ctx.sentEmails.length, 2)
  } finally {
    await ctx.close()
  }
})
