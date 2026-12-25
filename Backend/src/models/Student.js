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
    // Extended Registration Fields
    title: { type: String, trim: true, default: '' },
    firstName: { type: String, trim: true, default: '' },
    middleName: { type: String, trim: true, default: '' },
    lastName: { type: String, trim: true, default: '' },
    aadhaarName: { type: String, trim: true, default: '' },
    dob: { type: String, trim: true, default: '' },
    fatherName: { type: String, trim: true, default: '' },
    motherName: { type: String, trim: true, default: '' },
    gender: { type: String, trim: true, default: '' },
    at: { type: String, trim: true, default: '' },
    po: { type: String, trim: true, default: '' },
    ps: { type: String, trim: true, default: '' },
    dist: { type: String, trim: true, default: '' },
    pin: { type: String, trim: true, default: '' },
    photoUrl: { type: String, default: '' },
    photoPublicId: { type: String, default: '' },
    signatureUrl: { type: String, default: '' },
    signaturePublicId: { type: String, default: '' },
    aadhaarUrl: { type: String, default: '' },
    aadhaarPublicId: { type: String, default: '' },
    paymentMethod: { type: String, trim: true, default: 'Pay at Academy / Cash' },
    paymentAmount: { type: Number, default: 0 },
    transactionId: { type: String, trim: true, default: '' },
    paymentStatus: { type: String, trim: true, default: 'Pending' },
    paymentReceiptNo: { type: String, trim: true, default: '' },
    eraUserId: { type: String, trim: true, default: '' },
    eraPassword: { type: String, trim: true, default: '' },
    admitCardReady: { type: Boolean, default: false },
    rollNumber: { type: String, trim: true, default: '' },
    examDate: { type: String, trim: true, default: '' },
    examCenter: { type: String, trim: true, default: 'Smart Computer Academy, Sabira' },
    certificateReady: { type: Boolean, default: false },
    certificateNo: { type: String, trim: true, default: '' },
    source: { type: String, enum: ['admin', 'registration'], default: 'admin' },
    registrationNo: { type: String, trim: true, default: '' },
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
    title: doc.title || '',
    firstName: doc.firstName || '',
    middleName: doc.middleName || '',
    lastName: doc.lastName || '',
    aadhaarName: doc.aadhaarName || '',
    dob: doc.dob || '',
    fatherName: doc.fatherName || '',
    motherName: doc.motherName || '',
    gender: doc.gender || '',
    at: doc.at || '',
    po: doc.po || '',
    ps: doc.ps || '',
    dist: doc.dist || '',
    pin: doc.pin || '',
    photoUrl: doc.photoUrl || '',
    photoPublicId: doc.photoPublicId || '',
    signatureUrl: doc.signatureUrl || '',
    signaturePublicId: doc.signaturePublicId || '',
    source: doc.source === 'registration' ? 'registration' : 'admin',
    registrationNo: doc.registrationNo || '',
    aadhaarUrl: doc.aadhaarUrl || '',
    aadhaarPublicId: doc.aadhaarPublicId || '',
    paymentMethod: doc.paymentMethod || 'Pay at Academy / Cash',
    paymentAmount: Number(doc.paymentAmount || 0),
    transactionId: doc.transactionId || '',
    paymentStatus: doc.paymentStatus || 'Pending',
    paymentReceiptNo: doc.paymentReceiptNo || '',
    eraUserId: doc.eraUserId || '',
    eraPassword: doc.eraPassword || '',
    admitCardReady: Boolean(doc.admitCardReady),
    rollNumber: doc.rollNumber || '',
    examDate: doc.examDate || '',
    examCenter: doc.examCenter || 'Smart Computer Academy, Sabira',
    certificateReady: Boolean(doc.certificateReady),
    certificateNo: doc.certificateNo || '',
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
    async createStudent({ studentId, name, email, phone, parentName, parentPhone, course, batch, password, createdBy, ...extra }) {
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
        ...extra,
        studentId: assignedId,
        name: name.trim(),
        email: email ? email.trim().toLowerCase() : undefined,
        phone: phone ? phone.trim() : '',
        parentName: parentName ? parentName.trim() : (extra.fatherName ? String(extra.fatherName).trim() : ''),
        parentPhone: parentPhone ? parentPhone.trim() : '',
        course: course.trim(),
        batch: batch ? batch.trim() : 'Regular',
        passwordHash: hashPassword(password),
        role: 'student',
        isActive: true,
        tokenVersion: 1,
        createdBy: createdBy || 'admin',
        source: extra.source === 'registration' ? 'registration' : 'admin',
        registrationNo: extra.registrationNo ? String(extra.registrationNo).trim() : '',
        paymentReceiptNo: extra.paymentReceiptNo || `RCPT-${assignedId.replace('SCA-', '')}`,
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

    async findByRegistrationNo(registrationNo) {
      if (!registrationNo) return null
      const doc = await Student.findOne({ registrationNo: String(registrationNo).trim() })
      return doc ? sanitizeStudent(doc) : null
    },

    async findByEmail(email) {
      if (!email) return null
      const doc = await Student.findOne({ email: String(email).trim().toLowerCase() })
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

    async updateStudent(id, { name, email, phone, parentName, parentPhone, course, batch, password, ...extra }) {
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

      const extraFields = [
        'title', 'firstName', 'middleName', 'lastName', 'aadhaarName', 'dob',
        'fatherName', 'motherName', 'gender', 'at', 'po', 'ps', 'dist', 'pin',
        'photoUrl', 'photoPublicId', 'signatureUrl', 'signaturePublicId',
        'aadhaarUrl', 'aadhaarPublicId', 'paymentMethod', 'paymentAmount',
        'transactionId', 'paymentStatus', 'paymentReceiptNo', 'eraUserId',
        'eraPassword', 'admitCardReady', 'rollNumber', 'examDate', 'examCenter',
        'certificateReady', 'certificateNo',
      ]
      for (const field of extraFields) {
        if (extra[field] !== undefined) {
          student[field] = extra[field]
        }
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
