const mongoose = require('mongoose')

const studyMaterialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      default: null,
    },
    course: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['Notes', 'Assignment', 'Lab Guide', 'Syllabus'],
      default: 'Notes',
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
    fileFormat: {
      type: String,
      default: '',
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    uploadedBy: {
      type: String,
      default: 'admin',
    },
  },
  {
    timestamps: true,
    collection: 'studymaterials',
  }
)

const StudyMaterial =
  mongoose.models.StudyMaterial || mongoose.model('StudyMaterial', studyMaterialSchema)

function sanitizeMaterial(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    description: doc.description,
    courseId: doc.courseId ? String(doc.courseId) : null,
    course: doc.course,
    category: doc.category,
    fileUrl: doc.fileUrl,
    cloudinaryPublicId: doc.cloudinaryPublicId,
    resourceType: doc.resourceType,
    fileFormat: doc.fileFormat,
    fileSize: doc.fileSize,
    uploadedBy: doc.uploadedBy,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function normalizeCourseKey(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s*-\s*\d+\s*(months?|years?)\s*$/i, '')
    .replace(/['"`\-\s]/g, '')
    .trim()
}

function createMongoStudyMaterialStore() {
  return {
    async createMaterial(data) {
      const created = await StudyMaterial.create(data)
      return sanitizeMaterial(created)
    },

    async listMaterials({ courseId, course, category } = {}) {
      const query = {}
      if (courseId) query.courseId = courseId
      if (category) query.category = category
      const list = await StudyMaterial.find(query).sort({ createdAt: -1 })
      const mapped = list.map(sanitizeMaterial)
      if (course && String(course).trim()) {
        const targetKey = normalizeCourseKey(course)
        return mapped.filter((item) => normalizeCourseKey(item.course) === targetKey)
      }
      return mapped
    },

    async findById(id) {
      const doc = await StudyMaterial.findById(id)
      return doc ? sanitizeMaterial(doc) : null
    },

    async updateMaterial(id, data) {
      const doc = await StudyMaterial.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
      return doc ? sanitizeMaterial(doc) : null
    },

    async deleteMaterial(id) {
      const doc = await StudyMaterial.findByIdAndDelete(id)
      return doc ? sanitizeMaterial(doc) : null
    },
  }
}

module.exports = {
  StudyMaterial,
  createMongoStudyMaterialStore,
}
