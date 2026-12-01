const mongoose = require('mongoose')

const certificateSchema = new mongoose.Schema(
  {
    certificateNo: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    studentId: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    course: {
      type: String,
      required: true,
      trim: true,
    },
    grade: {
      type: String,
      trim: true,
      default: 'Completed',
    },
    issueDate: {
      type: String,
      trim: true,
      default: () => new Date().toISOString().slice(0, 10),
    },
    remarks: {
      type: String,
      trim: true,
      default: '',
    },
    fileUrl: {
      type: String,
      required: true,
    },
    cloudinaryPublicId: {
      type: String,
      required: true,
    },
    resourceType: {
      type: String,
      default: 'raw',
    },
    uploadedBy: {
      type: String,
      default: 'admin',
    },
  },
  {
    timestamps: true,
    collection: 'certificates',
  }
)

const Certificate =
  mongoose.models.Certificate || mongoose.model('Certificate', certificateSchema)

function sanitizeCertificate(doc) {
  return {
    id: String(doc._id),
    certificateNo: doc.certificateNo,
    studentId: doc.studentId,
    studentName: doc.studentName,
    course: doc.course,
    grade: doc.grade || 'Completed',
    issueDate: doc.issueDate || '',
    remarks: doc.remarks || '',
    fileUrl: doc.fileUrl,
    cloudinaryPublicId: doc.cloudinaryPublicId,
    resourceType: doc.resourceType || 'raw',
    uploadedBy: doc.uploadedBy,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoCertificateStore() {
  async function generateCertificateNo() {
    const year = new Date().getFullYear()
    const prefix = `SCA-CERT-${year}-`
    const count = await Certificate.countDocuments({ certificateNo: { $regex: `^${prefix}` } })
    let seq = count + 1
    let candidate = `${prefix}${String(seq).padStart(4, '0')}`
    while (await Certificate.exists({ certificateNo: candidate })) {
      seq += 1
      candidate = `${prefix}${String(seq).padStart(4, '0')}`
    }
    return candidate
  }

  return {
    async createCertificate(data) {
      const certificateNo = data.certificateNo
        ? data.certificateNo.trim().toUpperCase()
        : await generateCertificateNo()

      const existing = await Certificate.findOne({ certificateNo })
      if (existing) {
        const err = new Error(`Certificate number ${certificateNo} already exists`)
        err.statusCode = 409
        throw err
      }

      const created = await Certificate.create({
        ...data,
        certificateNo,
      })
      return sanitizeCertificate(created)
    },

    async listCertificates({ studentId, course } = {}) {
      const query = {}
      if (studentId) query.studentId = studentId.trim().toUpperCase()
      if (course) query.course = course
      const list = await Certificate.find(query).sort({ createdAt: -1 })
      return list.map(sanitizeCertificate)
    },

    async findById(id) {
      const doc = await Certificate.findById(id)
      return doc ? sanitizeCertificate(doc) : null
    },

    async updateCertificate(id, data) {
      const doc = await Certificate.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
      return doc ? sanitizeCertificate(doc) : null
    },

    async deleteCertificate(id) {
      const doc = await Certificate.findByIdAndDelete(id)
      return doc ? sanitizeCertificate(doc) : null
    },
  }
}

module.exports = {
  Certificate,
  createMongoCertificateStore,
}
