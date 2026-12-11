const express = require('express')
const { uploadCourseImage } = require('../middleware/uploadMiddleware')
const {
  validateNotificationCreate,
  validateNotificationUpdate,
} = require('../middleware/validate')

function createNotificationRouter({ notificationController, authMiddleware }) {
  const router = express.Router()
  const {
    listNotifications,
    listActiveNotifications,
    createNotification,
    updateNotification,
    toggleNotificationStatus,
    deleteNotification,
  } = notificationController
  const { authenticate, requireAdmin } = authMiddleware

  // Public endpoint for website visitors
  router.get('/active', listActiveNotifications)

  // Admin endpoints
  router.get('/', authenticate, requireAdmin, listNotifications)
  router.post(
    '/',
    authenticate,
    requireAdmin,
    uploadCourseImage,
    validateNotificationCreate,
    createNotification
  )
  router.put(
    '/:id',
    authenticate,
    requireAdmin,
    uploadCourseImage,
    validateNotificationUpdate,
    updateNotification
  )
  router.patch('/:id/status', authenticate, requireAdmin, toggleNotificationStatus)
  router.delete('/:id', authenticate, requireAdmin, deleteNotification)

  return router
}

module.exports = { createNotificationRouter }
