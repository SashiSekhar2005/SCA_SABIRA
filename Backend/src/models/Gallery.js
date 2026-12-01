const mongoose = require('mongoose')

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['Computer Lab', 'Creative Studio', 'Events'],
      default: 'Computer Lab',
    },
    caption: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      required: true,
    },
    cloudinaryPublicId: {
      type: String,
      required: true,
    },
    uploadedBy: {
      type: String,
      default: 'admin',
    },
  },
  {
    timestamps: true,
    collection: 'galleries',
  }
)

const Gallery = mongoose.models.Gallery || mongoose.model('Gallery', gallerySchema)

function sanitizePhoto(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    category: doc.category,
    caption: doc.caption || '',
    imageUrl: doc.imageUrl,
    cloudinaryPublicId: doc.cloudinaryPublicId,
    uploadedBy: doc.uploadedBy,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoGalleryStore() {
  return {
    async createPhoto(data) {
      const created = await Gallery.create(data)
      return sanitizePhoto(created)
    },

    async listPhotos({ category } = {}) {
      const query = {}
      if (category && category !== 'All') query.category = category
      const list = await Gallery.find(query).sort({ createdAt: -1 })
      return list.map(sanitizePhoto)
    },

    async findById(id) {
      const doc = await Gallery.findById(id)
      return doc ? sanitizePhoto(doc) : null
    },

    async updatePhoto(id, data) {
      const doc = await Gallery.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
      return doc ? sanitizePhoto(doc) : null
    },

    async deletePhoto(id) {
      const doc = await Gallery.findByIdAndDelete(id)
      return doc ? sanitizePhoto(doc) : null
    },
  }
}

module.exports = {
  Gallery,
  createMongoGalleryStore,
}
