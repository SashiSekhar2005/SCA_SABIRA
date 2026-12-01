const mongoose = require('mongoose')
const { hashPassword, verifyPassword } = require('../utils/crypto')

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      sparse: true,
      unique: true,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    parentName: {
      type: String,
      trim: true,
      default: '',
    },
    parentPhone: {
      type: String,
      trim: true,
      default: '',
    },
    course: {
      type: String,
      required: true,
      trim: true,
    },
    batch: {
      type: String,
      trim: true,
      default: 'Regular',
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['student'],
      default: 'student',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    tokenVersion: {
      type: Number,
      default: 1,
    },
    createdBy: {
      type: String,
      default: 'admin',
    },
  },
  {
    timestamps: true,
    collection: 'students',
  }
)

const Student = mongoose.models.Student || mongoose.model('Student', studentSchema)

function sanitizeStudent(doc) {
  return {
    id: String(doc._id),
    studentId: doc.studentId,
    name: doc.name,
    email: doc.email || null,
    phone: doc.phone || '',
    parentName: doc.parentName || '',
    parentPhone: doc.parentPhone || '',
    course: doc.course,
    batch: doc.batch,
    role: doc.role,
    isActive: Boolean(doc.isActive),
    tokenVersion: doc.tokenVersion,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoStudentStore() {
  async function generateNextStudentId() {
    const year = new Date().getFullYear()
    const prefix = `SCA-${year}-`
    const count = await Student.countDocuments({ studentId: { $regex: `^${prefix}` } })
    let seq = count + 1
    let candidate = `${prefix}${String(seq).padStart(4, '0')}`
    while (await Student.exists({ studentId: candidate })) {
      seq += 1
      candidate = `${prefix}${String(seq).padStart(4, '0')}`
    }
    return candidate
  }

  return {
    async createStudent({ studentId, name, email, phone, parentName, parentPhone, course, batch, password, createdBy }) {
      const assignedId = studentId
        ? studentId.trim().toUpperCase()
        : await generateNextStudentId()

      const existingById = await Student.findOne({ studentId: assignedId })
      if (existingById) {
        const err = new Error(`Student ID ${assignedId} already exists`)
        err.statusCode = 409
        throw err
      }

      if (email) {
        const normalizedEmail = email.trim().toLowerCase()
        const existingByEmail = await Student.findOne({ email: normalizedEmail })
        if (existingByEmail) {
          const err = new Error(`Email ${normalizedEmail} is already registered to a student`)
          err.statusCode = 409
          throw err
        }
      }

      const created = await Student.create({
        studentId: assignedId,
        name: name.trim(),
        email: email ? email.trim().toLowerCase() : undefined,
        phone: phone ? phone.trim() : '',
        parentName: parentName ? parentName.trim() : '',
        parentPhone: parentPhone ? parentPhone.trim() : '',
        course: course.trim(),
        batch: batch ? batch.trim() : 'Regular',
        passwordHash: hashPassword(password),
        role: 'student',
        isActive: true,
        tokenVersion: 1,
        createdBy: createdBy || 'admin',
      })

      return sanitizeStudent(created)
    },

    async listStudents() {
      const list = await Student.find({}).sort({ createdAt: -1 })
      return list.map(sanitizeStudent)
    },

    async findById(id) {
      const doc = await Student.findById(id)
      return doc ? sanitizeStudent(doc) : null
    },

    async verifyCredentials(identifier, password) {
      if (typeof identifier !== 'string' || typeof password !== 'string') {
        return null
      }
      const trimmed = identifier.trim()
      const student = await Student.findOne({
        $or: [
          { studentId: trimmed.toUpperCase() },
          { email: trimmed.toLowerCase() },
        ],
      })

      if (!student || !student.isActive) {
        return null
      }

      if (!verifyPassword(password, student.passwordHash)) {
        return null
      }

      return sanitizeStudent(student)
    },

    async updateStatus(id, isActive) {
      const doc = await Student.findByIdAndUpdate(
        id,
        { isActive: Boolean(isActive), $inc: { tokenVersion: isActive ? 0 : 1 } },
        { new: true }
      )
      return doc ? sanitizeStudent(doc) : null
    },

    async updateStudent(id, { name, email, phone, parentName, parentPhone, course, batch, password }) {
      const student = await Student.findById(id)
      if (!student) return null

      if (email !== undefined) {
        const normalized = email ? email.trim().toLowerCase() : undefined
        if (normalized && normalized !== student.email) {
          const dup = await Student.findOne({ email: normalized, _id: { $ne: id } })
          if (dup) {
            const err = new Error(`Email ${normalized} is already registered to a student`)
            err.statusCode = 409
            throw err
          }
        }
        student.email = normalized
      }
      if (name !== undefined) student.name = name.trim()
      if (phone !== undefined) student.phone = phone.trim()
      if (parentName !== undefined) student.parentName = parentName.trim()
      if (parentPhone !== undefined) student.parentPhone = parentPhone.trim()
      if (course !== undefined) student.course = course.trim()
      if (batch !== undefined) student.batch = batch.trim() || 'Regular'
      if (password) {
        student.passwordHash = hashPassword(password)
        student.tokenVersion += 1
      }

      await student.save()
      return sanitizeStudent(student)
    },

    async deleteStudent(id) {
      const doc = await Student.findByIdAndDelete(id)
      return doc ? sanitizeStudent(doc) : null
    },

    async revokeTokens(id) {
      const doc = await Student.findByIdAndUpdate(
        id,
        { $inc: { tokenVersion: 1 } },
        { new: true }
      )
      return doc ? sanitizeStudent(doc) : null
    },
  }
}

module.exports = {
  Student,
  createMongoStudentStore,
}
