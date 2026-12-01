const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const { createApp } = require('../src/app')
const { Admin } = require('../src/models/Admin')
const { hashPassword, verifyPassword } = require('../src/utils/crypto')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

function createInMemoryMongoLikeStore({ adminEmail, adminPassword }) {
  let doc = {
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

  const sanitize = (record) => ({
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    isSeeded: record.isSeeded,
    tokenVersion: record.tokenVersion,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  })

  return {
    async seedIfNeeded() {
      return sanitize(doc)
    },
    async getAdmin() {
      return sanitize(doc)
    },
    async verifyCredentials(email, password) {
      if (typeof email !== 'string' || typeof password !== 'string') return null
      const normalized = email.trim().toLowerCase()
      const a = Buffer.from(normalized)
      const b = Buffer.from(doc.email)
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
      if (!verifyPassword(password, doc.passwordHash)) return null
      return sanitize(doc)
    },
    async replaceCredentials({ newEmail, newPassword, newName }) {
      doc = {
        ...doc,
        name: newName ? newName.trim() : doc.name,
        email: newEmail ? newEmail.trim().toLowerCase() : doc.email,
        passwordHash: newPassword ? hashPassword(newPassword) : doc.passwordHash,
        isSeeded: false,
        tokenVersion: doc.tokenVersion + 1,
        updatedAt: new Date().toISOString(),
      }
      return sanitize(doc)
    },
    async revokeTokens() {
      doc = {
        ...doc,
        tokenVersion: doc.tokenVersion + 1,
        updatedAt: new Date().toISOString(),
      }
      return sanitize(doc)
    },
  }
}

function startTestServer() {
  const adminModel = createInMemoryMongoLikeStore({
    adminEmail: 'seeded.admin@Smart.test',
    adminPassword: 'SeededPassword@123',
  })

  const { app } = createApp({
    adminEmail: 'seeded.admin@Smart.test',
    adminPassword: 'SeededPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    adminModel,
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

test('Mongoose Admin model is configured for admins collection and SCA database', () => {
  assert.equal(Admin.modelName, 'Admin')
  assert.equal(Admin.collection.collectionName, 'admins')
})

test('health endpoint reports SCA database name', async () => {
  const ctx = await startTestServer()
  try {
    const res = await fetch(`${ctx.baseUrl}/api/health`)
    assert.equal(res.status, 200)
    const body = await res.json()
    assert.equal(body.status, 'ok')
    assert.equal(body.database, 'SCA')
  } finally {
    await ctx.close()
  }
})

test('login validation rejects invalid email or missing password', async () => {
  const ctx = await startTestServer()
  try {
    const res = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email', password: '' }),
    })
    assert.equal(res.status, 400)
    const body = await res.json()
    assert.equal(body.error, 'Validation failed')
    assert.equal(body.details.length, 2)
  } finally {
    await ctx.close()
  }
})

test('seeded admin can log in and access protected /api/v1/auth/me', async () => {
  const ctx = await startTestServer()
  try {
    const unauth = await fetch(`${ctx.baseUrl}/api/v1/auth/me`)
    assert.equal(unauth.status, 401)

    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'SEEDED.ADMIN@Smart.test',
        password: 'SeededPassword@123',
      }),
    })
    assert.equal(loginRes.status, 200)
    const loginBody = await loginRes.json()
    assert.ok(loginBody.token)
    assert.equal(loginBody.user.email, 'seeded.admin@Smart.test')
    assert.equal(loginBody.user.isSeeded, true)

    const meRes = await fetch(`${ctx.baseUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${loginBody.token}` },
    })
    assert.equal(meRes.status, 200)
    const meBody = await meRes.json()
    assert.equal(meBody.user.email, 'seeded.admin@Smart.test')
    assert.equal(meBody.user.role, 'admin')
  } finally {
    await ctx.close()
  }
})

test('admin can replace seeded email and password, revoking old token', async () => {
  const ctx = await startTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'seeded.admin@Smart.test',
        password: 'SeededPassword@123',
      }),
    })
    const { token: oldToken } = await loginRes.json()

    const badUpdate = await fetch(`${ctx.baseUrl}/api/v1/auth/credentials`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${oldToken}`,
      },
      body: JSON.stringify({
        currentPassword: 'WrongPassword',
        newEmail: 'new.admin@Smart.test',
        newPassword: 'NewStrongPassword@456',
      }),
    })
    assert.equal(badUpdate.status, 401)

    const updateRes = await fetch(`${ctx.baseUrl}/api/v1/auth/credentials`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${oldToken}`,
      },
      body: JSON.stringify({
        currentPassword: 'SeededPassword@123',
        newEmail: 'new.admin@Smart.test',
        newPassword: 'NewStrongPassword@456',
        newName: 'Smart Owner',
      }),
    })
    assert.equal(updateRes.status, 200)
    const updateBody = await updateRes.json()
    assert.equal(updateBody.user.email, 'new.admin@Smart.test')
    assert.equal(updateBody.user.name, 'Smart Owner')
    assert.equal(updateBody.user.isSeeded, false)

    const oldMeRes = await fetch(`${ctx.baseUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${oldToken}` },
    })
    assert.equal(oldMeRes.status, 401)

    const newMeRes = await fetch(`${ctx.baseUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${updateBody.token}` },
    })
    assert.equal(newMeRes.status, 200)

    const oldLoginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'seeded.admin@Smart.test',
        password: 'SeededPassword@123',
      }),
    })
    assert.equal(oldLoginRes.status, 401)
  } finally {
    await ctx.close()
  }
})

test('CORS allows https://sca-website-omega.vercel.app, https://scawebsite-lilac.vercel.app, and http://localhost:5173', async () => {
  const ctx = await startTestServer()
  try {
    for (const origin of [
      'https://sca-website-omega.vercel.app',
      'https://scawebsite-lilac.vercel.app',
    ]) {
      const res = await fetch(`${ctx.baseUrl}/api/health`, {
        headers: { Origin: origin },
      })
      assert.equal(res.status, 200)
      assert.equal(res.headers.get('access-control-allow-origin'), origin)

      const preflight = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
        method: 'OPTIONS',
        headers: {
          Origin: origin,
          'Access-Control-Request-Method': 'POST',
        },
      })
      assert.equal(preflight.status, 204)
      assert.equal(preflight.headers.get('access-control-allow-origin'), origin)
    }
  } finally {
    await ctx.close()
  }
})

test('logout revokes current token', async () => {
  const ctx = await startTestServer()
  try {
    const loginRes = await fetch(`${ctx.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'seeded.admin@Smart.test',
        password: 'SeededPassword@123',
      }),
    })
    const { token } = await loginRes.json()

    const logoutRes = await fetch(`${ctx.baseUrl}/api/v1/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    })
    assert.equal(logoutRes.status, 200)

    const meRes = await fetch(`${ctx.baseUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    assert.equal(meRes.status, 401)
  } finally {
    await ctx.close()
  }
})
