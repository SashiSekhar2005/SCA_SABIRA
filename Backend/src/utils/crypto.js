const crypto = require('node:crypto')

const SCRYPT_KEYLEN = 64

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN).toString('hex')
  return `${salt}:${derived}`
}

function verifyPassword(password, storedHash) {
  if (typeof password !== 'string' || typeof storedHash !== 'string') {
    return false
  }
  const parts = storedHash.split(':')
  if (parts.length !== 2) {
    return false
  }
  const [salt, keyHex] = parts
  const expectedKey = Buffer.from(keyHex, 'hex')
  const actualKey = crypto.scryptSync(password, salt, SCRYPT_KEYLEN)
  if (expectedKey.length !== actualKey.length) {
    return false
  }
  return crypto.timingSafeEqual(actualKey, expectedKey)
}

function encodeBase64Url(value) {
  return Buffer.from(JSON.stringify(value)).toString('base64url')
}

function decodeBase64Url(segment) {
  const json = Buffer.from(segment, 'base64url').toString('utf8')
  return JSON.parse(json)
}

function createAccessToken(payload, secret, expiresIn = 3600, now = Math.floor(Date.now() / 1000)) {
  const header = encodeBase64Url({ alg: 'HS256', typ: 'JWT' })
  const body = encodeBase64Url({
    ...payload,
    iat: now,
    exp: now + expiresIn,
  })
  const content = `${header}.${body}`
  const signature = crypto.createHmac('sha256', secret).update(content).digest('base64url')
  return `${content}.${signature}`
}

function verifyAccessToken(token, secret, now = Math.floor(Date.now() / 1000)) {
  if (typeof token !== 'string') {
    return { valid: false, reason: 'Missing token' }
  }

  const segments = token.split('.')
  if (segments.length !== 3) {
    return { valid: false, reason: 'Malformed token' }
  }

  const [headerSeg, payloadSeg, sigSeg] = segments
  const content = `${headerSeg}.${payloadSeg}`
  const expectedSig = crypto.createHmac('sha256', secret).update(content).digest('base64url')

  const sigBuf = Buffer.from(sigSeg)
  const expectedBuf = Buffer.from(expectedSig)
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { valid: false, reason: 'Invalid token signature' }
  }

  let header
  let payload
  try {
    header = decodeBase64Url(headerSeg)
    payload = decodeBase64Url(payloadSeg)
  } catch {
    return { valid: false, reason: 'Invalid token encoding' }
  }

  if (header?.alg !== 'HS256' || header?.typ !== 'JWT') {
    return { valid: false, reason: 'Unsupported token type' }
  }

  if (typeof payload?.exp !== 'number' || payload.exp <= now) {
    return { valid: false, reason: 'Token expired' }
  }

  return { valid: true, payload }
}

module.exports = {
  hashPassword,
  verifyPassword,
  createAccessToken,
  verifyAccessToken,
}
