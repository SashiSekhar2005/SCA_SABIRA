const express = require('express')
const { uploadMaterialFile } = require('../middleware/uploadMiddleware')
const {
  validateCertificateUpload,
  validateCertificateUpdate,
} = require('../middleware/validate')

function createCertificateRouter({ certificateController, authMiddleware }) {
  const router = express.Router()
  const { listCertificates, uploadCertificate, updateCertificate, deleteCertificate } =
    certificateController
  const { authenticate, requireAdmin, requireRoles } = authMiddleware

  router.get('/', authenticate, requireRoles('admin', 'student'), listCertificates)

  router.post(
    '/',
    authenticate,
    requireAdmin,
    uploadMaterialFile,
    validateCertificateUpload,
    uploadCertificate
  )

  router.put(
    '/:id',
    authenticate,
    requireAdmin,
    uploadMaterialFile,
    validateCertificateUpdate,
    updateCertificate
  )

  router.delete('/:id', authenticate, requireAdmin, deleteCertificate)

  return router
}

module.exports = { createCertificateRouter }
