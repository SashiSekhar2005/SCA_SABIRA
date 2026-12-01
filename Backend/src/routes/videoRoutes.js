const express = require('express')
const { uploadVideoWithThumbnail } = require('../middleware/uploadMiddleware')
const { validateVideoUpload, validateVideoUpdate } = require('../middleware/validate')

function createVideoRouter({ videoController, authMiddleware }) {
  const router = express.Router()
  const { listVideos, getUploadSignature, uploadVideo, updateVideo, deleteVideo } =
    videoController
  const { authenticate, requireAdmin } = authMiddleware

  router.get('/', listVideos)
  router.get('/upload-signature', authenticate, requireAdmin, getUploadSignature)

  router.post(
    '/',
    authenticate,
    requireAdmin,
    uploadVideoWithThumbnail,
    validateVideoUpload,
    uploadVideo
  )

  router.put(
    '/:id',
    authenticate,
    requireAdmin,
    uploadVideoWithThumbnail,
    validateVideoUpdate,
    updateVideo
  )

  router.delete('/:id', authenticate, requireAdmin, deleteVideo)

  return router
}

module.exports = { createVideoRouter }
