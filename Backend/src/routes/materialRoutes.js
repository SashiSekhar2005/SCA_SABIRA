const express = require('express')
const { uploadMaterialFile } = require('../middleware/uploadMiddleware')
const { validateMaterialUpload, validateMaterialUpdate } = require('../middleware/validate')

function createMaterialRouter({ materialController, authMiddleware }) {
  const router = express.Router()
  const { listMaterials, uploadMaterial, updateMaterial, deleteMaterial } = materialController
  const { authenticate, requireAdmin, requireRoles } = authMiddleware

  router.get('/', authenticate, requireRoles('admin', 'student'), listMaterials)

  router.post(
    '/',
    authenticate,
    requireAdmin,
    uploadMaterialFile,
    validateMaterialUpload,
    uploadMaterial
  )

  router.put(
    '/:id',
    authenticate,
    requireAdmin,
    uploadMaterialFile,
    validateMaterialUpdate,
    updateMaterial
  )

  router.delete('/:id', authenticate, requireAdmin, deleteMaterial)

  return router
}

module.exports = { createMaterialRouter }
