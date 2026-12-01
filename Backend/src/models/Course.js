const mongoose = require('mongoose')

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: 'Office & Basics',
    },
    duration: {
      type: String,
      required: true,
      trim: true,
    },
    level: {
      type: String,
      trim: true,
      default: 'Beginner',
    },
    mode: {
      type: String,
      trim: true,
      default: 'Classroom / Online',
    },
    price: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    highlights: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
      default: '',
    },
    cloudinaryPublicId: {
      type: String,
      default: '',
    },
    featured: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: String,
      default: 'admin',
    },
  },
  {
    timestamps: true,
    collection: 'courses',
  }
)

const Course = mongoose.models.Course || mongoose.model('Course', courseSchema)

function sanitizeCourse(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    category: doc.category,
    duration: doc.duration,
    level: doc.level,
    mode: doc.mode,
    price: doc.price,
    description: doc.description,
    highlights: Array.isArray(doc.highlights) ? doc.highlights : [],
    imageUrl: doc.imageUrl || '',
    cloudinaryPublicId: doc.cloudinaryPublicId || '',
    featured: Boolean(doc.featured),
    createdBy: doc.createdBy,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoCourseStore() {
  return {
    async createCourse(data) {
      const created = await Course.create(data)
      return sanitizeCourse(created)
    },

    async listCourses({ category, featured } = {}) {
      const query = {}
      if (category && category !== 'All Courses') query.category = category
      if (featured !== undefined) query.featured = Boolean(featured)
      const list = await Course.find(query).sort({ createdAt: -1 })
      return list.map(sanitizeCourse)
    },

    async findById(id) {
      const doc = await Course.findById(id)
      return doc ? sanitizeCourse(doc) : null
    },

    async updateCourse(id, data) {
      const doc = await Course.findByIdAndUpdate(id, data, { new: true, runValidators: true })
      return doc ? sanitizeCourse(doc) : null
    },

    async deleteCourse(id) {
      const doc = await Course.findByIdAndDelete(id)
      return doc ? sanitizeCourse(doc) : null
    },
  }
}

module.exports = {
  Course,
  createMongoCourseStore,
}
