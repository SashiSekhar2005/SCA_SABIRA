const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { Notification } = require('../src/models/Notification')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startNotificationTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

  const notifications = []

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

  const notificationModel = {
    async createNotification(data) {
      const item = {
        id: `notif-${notifications.length + 1}`,
        ...data,
        startAt: data.startAt ? new Date(data.startAt).toISOString() : null,
        endAt: data.endAt ? new Date(data.endAt).toISOString() : null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      notifications.unshift(item)
      return item
    },
    async listNotifications() {
      return [...notifications]
    },
    async listActiveNotifications(now = new Date()) {
      return notifications.filter((n) => {
        if (!n.isActive) return false
        if (n.startAt && new Date(n.startAt) > now) return false
        if (n.endAt && new Date(n.endAt) < now) return false
        return true
      })
    },
    async findById(id) {
      return notifications.find((n) => n.id === id) || null
    },
    async updateNotification(id, data) {
      const idx = notifications.findIndex((n) => n.id === id)
      if (idx === -1) return null
      const updated = {
        ...notifications[idx],
        ...data,
        startAt:
          data.startAt !== undefined
            ? data.startAt
              ? new Date(data.startAt).toISOString()
              : null
            : notifications[idx].startAt,
        endAt:
          data.endAt !== undefined
            ? data.endAt
              ? new Date(data.endAt).toISOString()
              : null
            : notifications[idx].endAt,
        updatedAt: new Date().toISOString(),
      }
      notifications[idx] = updated
      return updated
    },
    async deleteNotification(id) {
      const idx = notifications.findIndex((n) => n.id === id)
      if (idx === -1) return null
      return notifications.splice(idx, 1)[0]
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
        format: 'jpg',
        bytes: 4096,
      }
    },
    async deleteAsset() {
      return { result: 'ok' }
    },
  }

  const { app } = createApp({
    adminEmail: 'admin@smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
    notificationModel,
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

test('Mongoose Notification model uses notifications collection', () => {
  assert.equal(Notification.collection.collectionName, 'notifications')
})

test('admin creates popup notification with image, schedule & duration, toggles on/off, and deletes', async () => {
  const ctx = await startNotificationTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@smart.test',
        password: 'AdminPassword@123',
      }),
    })
    assert.equal(loginRes.status, 200)
    const { token } = await loginRes.json()

    // Create active notification with image and 15s display duration
    const formData = new FormData()
    formData.append('title', 'New ADCA Morning Batch')
    formData.append('sectionType', 'Batch')
    formData.append('courseOrBatch', 'ADCA - Morning 9 AM')
    formData.append('details', 'Admissions open for the upcoming morning batch.')
    formData.append('isActive', 'true')
    formData.append('displayDurationSeconds', '15')
    formData.append('delaySeconds', '2')
    formData.append('image', new Blob([Buffer.from('fake-image')], { type: 'image/jpeg' }), 'banner.jpg')

    const createRes = await fetch(`${ctx.baseUrl}/api/v1/notifications`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
    assert.equal(createRes.status, 201)
    const createdBody = await createRes.json()
    assert.equal(createdBody.notification.title, 'New ADCA Morning Batch')
    assert.equal(createdBody.notification.displayDurationSeconds, 15)
    assert.equal(createdBody.notification.isActive, true)
    assert.ok(createdBody.notification.imageUrl.includes('res.cloudinary.com'))

    const notifId = createdBody.notification.id

    // Public active endpoint returns it
    const activeRes = await fetch(`${ctx.baseUrl}/api/v1/notifications/active`)
    assert.equal(activeRes.status, 200)
    const activeBody = await activeRes.json()
    assert.equal(activeBody.notification.id, notifId)

    // Toggle OFF
    const toggleRes = await fetch(`${ctx.baseUrl}/api/v1/notifications/${notifId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ isActive: false }),
    })
    assert.equal(toggleRes.status, 200)
    const toggleBody = await toggleRes.json()
    assert.equal(toggleBody.notification.isActive, false)

    // Public active endpoint returns null when OFF
    const activeAfterOff = await fetch(`${ctx.baseUrl}/api/v1/notifications/active`)
    const afterOffBody = await activeAfterOff.json()
    assert.equal(afterOffBody.notification, null)

    // Delete notification
    const deleteRes = await fetch(`${ctx.baseUrl}/api/v1/notifications/${notifId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    assert.equal(deleteRes.status, 200)
  } finally {
    await ctx.close()
  }
})
