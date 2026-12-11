const { paginateArray } = require('../utils/pagination')

function listNotifications({ notificationModel }) {
  return async (req, res, next) => {
    try {
      const allNotifications = await notificationModel.listNotifications()
      const { items: notifications, pagination } = paginateArray(allNotifications, req.query)
      return res.status(200).json({ notifications, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function listActiveNotifications({ notificationModel }) {
  return async (_req, res, next) => {
    try {
      const notifications = await notificationModel.listActiveNotifications(new Date())
      return res.status(200).json({
        notification: notifications[0] || null,
        notifications,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createNotification({ notificationModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const payload = { ...req.validatedBody, createdBy: req.user.email }

      if (req.file) {
        const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/notifications',
          resourceType: 'image',
          filename: req.file.originalname,
        })
        payload.imageUrl = uploaded.url
        payload.cloudinaryPublicId = uploaded.publicId
      }

      const notification = await notificationModel.createNotification(payload)
      return res.status(201).json({
        message: 'Popup notification created successfully',
        notification,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function updateNotification({ notificationModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await notificationModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Notification not found' })
      }

      const { removeImage, ...updates } = req.validatedBody

      if (req.file) {
        const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/notifications',
          resourceType: 'image',
          filename: req.file.originalname,
        })
        if (existing.cloudinaryPublicId) {
          await cloudinaryService.deleteAsset(existing.cloudinaryPublicId, 'image')
        }
        updates.imageUrl = uploaded.url
        updates.cloudinaryPublicId = uploaded.publicId
      } else if (removeImage) {
        if (existing.cloudinaryPublicId) {
          await cloudinaryService.deleteAsset(existing.cloudinaryPublicId, 'image')
        }
        updates.imageUrl = ''
        updates.cloudinaryPublicId = ''
      }

      const notification = await notificationModel.updateNotification(req.params.id, updates)
      return res.status(200).json({
        message: 'Popup notification updated successfully',
        notification,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function toggleNotificationStatus({ notificationModel }) {
  return async (req, res, next) => {
    try {
      const { isActive } = req.body || {}
      if (typeof isActive !== 'boolean') {
        return res.status(400).json({ error: 'isActive boolean is required' })
      }

      const notification = await notificationModel.updateNotification(req.params.id, { isActive })
      if (!notification) {
        return res.status(404).json({ error: 'Notification not found' })
      }

      return res.status(200).json({
        message: `Notification turned ${notification.isActive ? 'ON' : 'OFF'}`,
        notification,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function deleteNotification({ notificationModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await notificationModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Notification not found' })
      }

      if (existing.cloudinaryPublicId) {
        await cloudinaryService.deleteAsset(existing.cloudinaryPublicId, 'image')
      }
      await notificationModel.deleteNotification(req.params.id)

      return res.status(200).json({
        message: 'Popup notification deleted successfully',
        notification: existing,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createNotificationController(deps) {
  return {
    listNotifications: listNotifications(deps),
    listActiveNotifications: listActiveNotifications(deps),
    createNotification: createNotification(deps),
    updateNotification: updateNotification(deps),
    toggleNotificationStatus: toggleNotificationStatus(deps),
    deleteNotification: deleteNotification(deps),
  }
}

module.exports = {
  listNotifications,
  listActiveNotifications,
  createNotification,
  updateNotification,
  toggleNotificationStatus,
  deleteNotification,
  createNotificationController,
}
