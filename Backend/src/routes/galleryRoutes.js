const express = require('express')
const { uploadCourseImage } = require('../middleware/uploadMiddleware')
const { validateGalleryUpload, validateGalleryUpdate } = require('../middleware/validate')

function createGalleryRouter({ galleryController, authMiddleware }) {
  const router = express.Router()
  const { listPhotos, uploadPhoto, updatePhoto, deletePhoto } = galleryController
  const { authenticate, requireAdmin } = authMiddleware

  router.get('/', listPhotos)

  router.post(
    '/',
    authenticate,
    requireAdmin,
    uploadCourseImage,
    validateGalleryUpload,
    uploadPhoto
  )

  router.put(
    '/:id',
    authenticate,
    requireAdmin,
    uploadCourseImage,
    validateGalleryUpdate,
    updatePhoto
  )

  router.delete('/:id', authenticate, requireAdmin, deletePhoto)

  return router
}

module.exports = { createGalleryRouter }
