const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { Gallery } = require('../src/models/Gallery')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function startGalleryTestServer() {
  const adminDoc = {
    id: '507f1f77bcf86cd799439011',
    name: 'Academy Admin',
    email: 'admin@Smart.test',
    passwordHash: hashPassword('AdminPassword@123'),
    role: 'admin',
    isSeeded: true,
    tokenVersion: 1,
  }

  const photos = []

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

  const galleryModel = {
    async createPhoto(data) {
      const item = { id: `gal-${photos.length + 1}`, ...data }
      photos.push(item)
      return item
    },
    async listPhotos({ category } = {}) {
      return photos.filter((p) => !category || category === 'All' || p.category === category)
    },
    async findById(id) {
      return photos.find((p) => p.id === id) || null
    },
    async deletePhoto(id) {
      const idx = photos.findIndex((p) => p.id === id)
      if (idx === -1) return null
      return photos.splice(idx, 1)[0]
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
    adminEmail: 'admin@Smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
    galleryModel,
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

test('Mongoose Gallery model uses galleries collection', () => {
  assert.equal(Gallery.collection.collectionName, 'galleries')
})

test('admin uploads multiple gallery photos to Cloudinary, public filters by category, admin deletes', async () => {
  const ctx = await startGalleryTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@Smart.test', password: 'AdminPassword@123' }),
    })
    const { token } = await loginRes.json()

    const uploadOne = async (title, category) => {
      const form = new FormData()
      form.append('title', title)
      form.append('category', category)
      form.append('caption', `${title} caption`)
      form.append('image', new Blob(['fake-jpg'], { type: 'image/jpeg' }), 'photo.jpg')
      return fetch(`${ctx.baseUrl}/api/v1/gallery`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      })
    }

    const r1 = await uploadOne('Lab Batch 1', 'Computer Lab')
    const r2 = await uploadOne('Studio Edit Suite', 'Creative Studio')
    const r3 = await uploadOne('Annual Prize Day', 'Events')
    assert.equal(r1.status, 201)
    assert.equal(r2.status, 201)
    assert.equal(r3.status, 201)

    const allRes = await fetch(`${ctx.baseUrl}/api/v1/gallery`)
    assert.equal(allRes.status, 200)
    const allBody = await allRes.json()
    assert.equal(allBody.photos.length, 3)

    const labRes = await fetch(`${ctx.baseUrl}/api/v1/gallery?category=Computer%20Lab`)
    const labBody = await labRes.json()
    assert.equal(labBody.photos.length, 1)
    assert.equal(labBody.photos[0].title, 'Lab Batch 1')

    const delRes = await fetch(`${ctx.baseUrl}/api/v1/gallery/${labBody.photos[0].id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    assert.equal(delRes.status, 200)

    const afterRes = await fetch(`${ctx.baseUrl}/api/v1/gallery`)
    const afterBody = await afterRes.json()
    assert.equal(afterBody.photos.length, 2)
  } finally {
    await ctx.close()
  }
})
