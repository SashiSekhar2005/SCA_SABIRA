const express = require('express')
const { uploadSettingsAssets } = require('../middleware/uploadMiddleware')

function createSettingsRouter({ settingsController, authMiddleware }) {
  const router = express.Router()
  const { getSettings, updateSettings } = settingsController
  const { authenticate, requireAdmin } = authMiddleware

  // Public read so registration & receipt pages can display payment QR, signature, and stamp
  router.get('/', getSettings)

  // Admin update
  router.put('/', authenticate, requireAdmin, uploadSettingsAssets, updateSettings)

  return router
}

module.exports = { createSettingsRouter }
