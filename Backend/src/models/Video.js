const mongoose = require('mongoose')

const videoSchema = new mongoose.Schema(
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
    section: {
      type: String,
      enum: ['Studio', 'Academy'],
      default: 'Studio',
    },
    category: {
      type: String,
      trim: true,
      default: 'Creative Studio',
    },
    course: {
      type: String,
      trim: true,
      default: '',
    },
    sourceType: {
      type: String,
      enum: ['cloudinary', 'youtube'],
      default: 'cloudinary',
    },
    videoUrl: {
      type: String,
      default: '',
    },
    youtubeUrl: {
      type: String,
      default: '',
    },
    youtubeId: {
      type: String,
      default: '',
    },
    thumbnailUrl: {
      type: String,
      default: '',
    },
    cloudinaryPublicId: {
      type: String,
      default: '',
    },
    duration: {
      type: String,
      default: '',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    uploadedBy: {
      type: String,
      default: 'admin',
    },
  },
  {
    timestamps: true,
    collection: 'videos',
  }
)

const Video = mongoose.models.Video || mongoose.model('Video', videoSchema)

function sanitizeVideo(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    description: doc.description,
    section: doc.section,
    category: doc.category,
    course: doc.course,
    sourceType: doc.sourceType || 'cloudinary',
    videoUrl: doc.videoUrl || '',
    youtubeUrl: doc.youtubeUrl || '',
    youtubeId: doc.youtubeId || '',
    thumbnailUrl: doc.thumbnailUrl || '',
    cloudinaryPublicId: doc.cloudinaryPublicId || '',
    duration: doc.duration || '',
    isFeatured: Boolean(doc.isFeatured),
    uploadedBy: doc.uploadedBy,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoVideoStore() {
  return {
    async createVideo(data) {
      const created = await Video.create(data)
      return sanitizeVideo(created)
    },

    async listVideos({ section, category, course, sourceType } = {}) {
      const query = {}
      if (section) query.section = section
      if (category) query.category = category
      if (course) query.course = course
      if (sourceType) query.sourceType = sourceType
      const list = await Video.find(query).sort({ createdAt: -1 })
      return list.map(sanitizeVideo)
    },

    async findById(id) {
      const doc = await Video.findById(id)
      return doc ? sanitizeVideo(doc) : null
    },

    async updateVideo(id, data) {
      const doc = await Video.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
      return doc ? sanitizeVideo(doc) : null
    },

    async deleteVideo(id) {
      const doc = await Video.findByIdAndDelete(id)
      return doc ? sanitizeVideo(doc) : null
    },
  }
}

module.exports = {
  Video,
  createMongoVideoStore,
}
