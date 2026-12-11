const express = require('express')
const { uploadRegistrationDocs } = require('../middleware/uploadMiddleware')
const {
  validateCreateStudentBody,
  validateUpdateStudentBody,
} = require('../middleware/validate')

function maybeUploadStudentDocs(req, res, next) {
  if (req.is('multipart/form-data')) {
    return uploadRegistrationDocs(req, res, next)
  }
  return next()
}

function createStudentRouter({ studentController, authMiddleware }) {
  const router = express.Router()
  const { createStudent, listStudents, updateStudent, updateStudentStatus, deleteStudent } =
    studentController
  const { authenticate, requireAdmin } = authMiddleware

  router.use(authenticate, requireAdmin)

  router.get('/', listStudents)
  router.post('/', maybeUploadStudentDocs, validateCreateStudentBody, createStudent)
  router.put('/:id', maybeUploadStudentDocs, validateUpdateStudentBody, updateStudent)
  router.patch('/:id/status', updateStudentStatus)
  router.delete('/:id', deleteStudent)

  return router
}

module.exports = { createStudentRouter }
