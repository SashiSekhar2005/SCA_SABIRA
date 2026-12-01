const mongoose = require('mongoose')
const crypto = require('node:crypto')
const { hashPassword, verifyPassword } = require('../utils/crypto')

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      default: 'Academy Admin',
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['admin'],
      default: 'admin',
    },
    isSeeded: {
      type: Boolean,
      default: true,
    },
    tokenVersion: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    collection: 'admins',
  }
)

const Admin = mongoose.models.Admin || mongoose.model('Admin', adminSchema)

function sanitizeAdmin(doc) {
  return {
    id: String(doc._id),
    name: doc.name,
    email: doc.email,
    role: doc.role,
    isSeeded: Boolean(doc.isSeeded),
    tokenVersion: doc.tokenVersion,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoAdminStore({ adminEmail, adminPassword, forceReseed = false }) {
  const normalizedSeedEmail = adminEmail.trim().toLowerCase()

  return {
    async seedIfNeeded() {
      const existing = await Admin.findOne({ role: 'admin' })

      if (!existing) {
        const created = await Admin.create({
          name: 'Academy Admin',
          email: normalizedSeedEmail,
          passwordHash: hashPassword(adminPassword),
          role: 'admin',
          isSeeded: true,
          tokenVersion: 1,
        })
        return sanitizeAdmin(created)
      }

      if (forceReseed || existing.isSeeded) {
        const emailChanged = existing.email !== normalizedSeedEmail
        const passwordChanged = !verifyPassword(adminPassword, existing.passwordHash)

        if (forceReseed || emailChanged || passwordChanged) {
          existing.email = normalizedSeedEmail
          existing.passwordHash = hashPassword(adminPassword)
          existing.isSeeded = true
          existing.tokenVersion += 1
          await existing.save()
        }
      }

      return sanitizeAdmin(existing)
    },

    async getAdmin() {
      const admin = await Admin.findOne({ role: 'admin' })
      return admin ? sanitizeAdmin(admin) : null
    },

    async verifyCredentials(email, password) {
      if (typeof email !== 'string' || typeof password !== 'string') {
        return null
      }
      const admin = await Admin.findOne({ role: 'admin' })
      if (!admin) {
        return null
      }

      const normalized = email.trim().toLowerCase()
      const emailBuf = Buffer.from(normalized)
      const storedBuf = Buffer.from(admin.email)
      if (
        emailBuf.length !== storedBuf.length ||
        !crypto.timingSafeEqual(emailBuf, storedBuf)
      ) {
        return null
      }

      if (!verifyPassword(password, admin.passwordHash)) {
        return null
      }

      return sanitizeAdmin(admin)
    },

    async replaceCredentials({ newEmail, newPassword, newName }) {
      const admin = await Admin.findOne({ role: 'admin' })
      if (!admin) {
        throw new Error('Admin account not found')
      }

      if (newEmail) {
        admin.email = newEmail.trim().toLowerCase()
      }
      if (newName) {
        admin.name = newName.trim()
      }
      if (newPassword) {
        admin.passwordHash = hashPassword(newPassword)
      }
      admin.isSeeded = false
      admin.tokenVersion += 1

      await admin.save()
      return sanitizeAdmin(admin)
    },

    async revokeTokens() {
      const admin = await Admin.findOne({ role: 'admin' })
      if (!admin) {
        return null
      }
      admin.tokenVersion += 1
      await admin.save()
      return sanitizeAdmin(admin)
    },
  }
}

module.exports = {
  Admin,
  createMongoAdminStore,
}
