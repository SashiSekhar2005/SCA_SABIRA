const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { SiteSettings } = require('../src/models/SiteSettings')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startSettingsTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

  let currentSettings = {
    upiId: '',
    paymentNote: 'Scan the QR code or pay to the UPI ID.',
    paymentScannerUrl: '',
    paymentScannerPublicId: '',
    digitalSignatureUrl: '',
    digitalSignaturePublicId: '',
    stampUrl: '',
    stampPublicId: '',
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

  const settingsModel = {
    async getSettings() {
      return { ...currentSettings }
    },
    async updateSettings(updates) {
      currentSettings = { ...currentSettings, ...updates }
      return { ...currentSettings }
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

  const { app } = createApp({
    adminEmail: 'admin@smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
    settingsModel,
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

test('Mongoose SiteSettings model uses site_settings collection', () => {
  assert.equal(SiteSettings.collection.collectionName, 'site_settings')
})

test('admin uploads payment QR scanner, UPI ID, digital signature and stamp, public reads them', async () => {
  const ctx = await startSettingsTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@smart.test', password: 'AdminPassword@123' }),
    })
    const { token } = await loginRes.json()

    const fd = new FormData()
    fd.append('upiId', 'smartacademy@okicici')
    fd.append('paymentNote', 'Pay via PhonePe / GPay and enter UTR.')
    fd.append('paymentScanner', new Blob([Buffer.from('qr')], { type: 'image/png' }), 'qr.png')
    fd.append('digitalSignature', new Blob([Buffer.from('sig')], { type: 'image/png' }), 'sig.png')
    fd.append('stamp', new Blob([Buffer.from('stamp')], { type: 'image/png' }), 'stamp.png')

    const updateRes = await fetch(`${ctx.baseUrl}/api/v1/settings`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: fd,
    })
    assert.equal(updateRes.status, 200)
    const updatedBody = await updateRes.json()
    assert.equal(updatedBody.settings.upiId, 'smartacademy@okicici')
    assert.ok(updatedBody.settings.paymentScannerUrl.includes('res.cloudinary.com'))
    assert.ok(updatedBody.settings.digitalSignatureUrl.includes('res.cloudinary.com'))
    assert.ok(updatedBody.settings.stampUrl.includes('res.cloudinary.com'))

    // Public read
    const pubRes = await fetch(`${ctx.baseUrl}/api/v1/settings`)
    assert.equal(pubRes.status, 200)
    const pubBody = await pubRes.json()
    assert.equal(pubBody.settings.upiId, 'smartacademy@okicici')
    assert.ok(pubBody.settings.stampUrl)
  } finally {
    await ctx.close()
  }
})
