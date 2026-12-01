const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function loadConfig(overrides = {}) {
  const adminEmail = (overrides.adminEmail ?? process.env.ADMIN_EMAIL ?? '').trim().toLowerCase()
  const adminPassword = overrides.adminPassword ?? process.env.ADMIN_PASSWORD ?? ''
  const jwtSecret = overrides.jwtSecret ?? process.env.JWT_SECRET ?? ''
  const jwtExpiresIn = Number(overrides.jwtExpiresIn ?? process.env.JWT_EXPIRES_IN ?? 3600)
  const port = Number(overrides.port ?? process.env.PORT ?? 5000)
  const rawOrigins =
    overrides.frontendOrigin ??
    process.env.FRONTEND_ORIGIN ??
    'http://localhost:5173,https://scawebsite-lilac.vercel.app'
  const frontendOrigins = String(rawOrigins)
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean)
  const frontendOrigin = frontendOrigins[0] || 'http://localhost:5173'
  const mongodbUri = overrides.mongodbUri ?? process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/SCA'
  const dbName = overrides.dbName ?? process.env.MONGODB_DB_NAME ?? 'SCA'
  const forceReseed = String(overrides.forceReseed ?? process.env.ADMIN_FORCE_RESEED ?? 'false') === 'true'

  const cloudinary = {
    cloudName: overrides.cloudinary?.cloudName ?? process.env.CLOUDINARY_CLOUD_NAME ?? '',
    apiKey: overrides.cloudinary?.apiKey ?? process.env.CLOUDINARY_API_KEY ?? '',
    apiSecret: overrides.cloudinary?.apiSecret ?? process.env.CLOUDINARY_API_SECRET ?? '',
  }

  const smtp = {
    host: overrides.smtp?.host ?? process.env.SMTP_HOST ?? '',
    port: Number(overrides.smtp?.port ?? process.env.SMTP_PORT ?? 587),
    user: overrides.smtp?.user ?? process.env.SMTP_USER ?? '',
    pass: overrides.smtp?.pass ?? process.env.SMTP_PASS ?? '',
    from:
      overrides.smtp?.from ??
      process.env.SMTP_FROM ??
      'Smart Computer Academy <Smartcomputer.Smart@gmail.com>',
  }

  if (!adminEmail || !EMAIL_REGEX.test(adminEmail)) {
    throw new Error('A valid ADMIN_EMAIL is required in environment configuration')
  }
  if (!adminPassword || typeof adminPassword !== 'string' || adminPassword.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters long')
  }
  if (!jwtSecret || typeof jwtSecret !== 'string' || jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long')
  }
  if (!Number.isFinite(jwtExpiresIn) || jwtExpiresIn <= 0) {
    throw new Error('JWT_EXPIRES_IN must be a positive number of seconds')
  }
  if (!mongodbUri || typeof mongodbUri !== 'string') {
    throw new Error('MONGODB_URI is required')
  }

  return {
    port,
    frontendOrigin,
    frontendOrigins,
    mongodbUri,
    dbName,
    adminEmail,
    adminPassword,
    jwtSecret,
    jwtExpiresIn,
    forceReseed,
    cloudinary,
    smtp,
  }
}

module.exports = { loadConfig, EMAIL_REGEX }
