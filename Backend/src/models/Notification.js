const mongoose = require('mongoose')

const NOTIFICATION_SECTIONS = ['Batch', 'Course', 'General']

const notificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    sectionType: {
      type: String,
      enum: NOTIFICATION_SECTIONS,
      default: 'Batch',
    },
    courseOrBatch: {
      type: String,
      trim: true,
      default: '',
    },
    details: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    cloudinaryPublicId: {
      type: String,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    startAt: {
      type: Date,
      default: null,
    },
    endAt: {
      type: Date,
      default: null,
    },
    displayDurationSeconds: {
      type: Number,
      default: 0,
      min: 0,
      max: 300,
    },
    delaySeconds: {
      type: Number,
      default: 1,
      min: 0,
      max: 60,
    },
    ctaText: {
      type: String,
      trim: true,
      default: 'Explore Courses',
    },
    ctaLink: {
      type: String,
      trim: true,
      default: '/academy',
    },
    createdBy: {
      type: String,
      default: 'admin',
    },
  },
  {
    timestamps: true,
    collection: 'notifications',
  }
)

const Notification =
  mongoose.models.Notification || mongoose.model('Notification', notificationSchema)

function sanitizeNotification(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    sectionType: doc.sectionType || 'Batch',
    courseOrBatch: doc.courseOrBatch || '',
    details: doc.details || '',
    imageUrl: doc.imageUrl || '',
    cloudinaryPublicId: doc.cloudinaryPublicId || '',
    isActive: Boolean(doc.isActive),
    startAt: doc.startAt ? new Date(doc.startAt).toISOString() : null,
    endAt: doc.endAt ? new Date(doc.endAt).toISOString() : null,
    displayDurationSeconds: Number(doc.displayDurationSeconds || 0),
    delaySeconds: Number(doc.delaySeconds ?? 1),
    ctaText: doc.ctaText || 'Explore Courses',
    ctaLink: doc.ctaLink || '/academy',
    createdBy: doc.createdBy || 'admin',
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoNotificationStore() {
  return {
    async createNotification(data) {
      const created = await Notification.create(data)
      return sanitizeNotification(created)
    },

    async listNotifications() {
      const list = await Notification.find({}).sort({ createdAt: -1 })
      return list.map(sanitizeNotification)
    },

    async listActiveNotifications(now = new Date()) {
      const query = {
        isActive: true,
        $and: [
          { $or: [{ startAt: null }, { startAt: { $lte: now } }] },
          { $or: [{ endAt: null }, { endAt: { $gte: now } }] },
        ],
      }
      const list = await Notification.find(query).sort({ createdAt: -1 })
      return list.map(sanitizeNotification)
    },

    async findById(id) {
      const doc = await Notification.findById(id)
      return doc ? sanitizeNotification(doc) : null
    },

    async updateNotification(id, data) {
      const doc = await Notification.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
      return doc ? sanitizeNotification(doc) : null
    },

    async deleteNotification(id) {
      const doc = await Notification.findByIdAndDelete(id)
      return doc ? sanitizeNotification(doc) : null
    },
  }
}

module.exports = {
  Notification,
  NOTIFICATION_SECTIONS,
  createMongoNotificationStore,
}
