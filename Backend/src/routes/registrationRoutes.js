const express = require('express')
const {
  uploadRegistrationDocs,
  uploadMaterialFile,
} = require('../middleware/uploadMiddleware')
const { validateRegistrationCreate } = require('../middleware/validate')

function createRegistrationRouter({ registrationController, authMiddleware }) {
  const router = express.Router()
  const {
    createRegistration,
    checkRegistrationStatus,
    listRegistrations,
    updateRegistrationStatus,
    deleteRegistration,
  } = registrationController
  const { authenticate, requireAdmin } = authMiddleware

  // Public endpoints
  router.post(
    '/',
    uploadRegistrationDocs,
    validateRegistrationCreate,
    createRegistration
  )
  router.get('/status', checkRegistrationStatus)

  // Admin endpoints
  router.get('/', authenticate, requireAdmin, listRegistrations)
  router.put(
    '/:id',
    authenticate,
    requireAdmin,
    uploadMaterialFile,
    updateRegistrationStatus
  )
  router.delete('/:id', authenticate, requireAdmin, deleteRegistration)

  return router
}

module.exports = { createRegistrationRouter }
