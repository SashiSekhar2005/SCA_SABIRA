const express = require('express')
const {
  validateCreateStudentBody,
  validateUpdateStudentBody,
} = require('../middleware/validate')

function createStudentRouter({ studentController, authMiddleware }) {
  const router = express.Router()
  const { createStudent, listStudents, updateStudent, updateStudentStatus, deleteStudent } =
    studentController
  const { authenticate, requireAdmin } = authMiddleware

  router.use(authenticate, requireAdmin)

  router.get('/', listStudents)
  router.post('/', validateCreateStudentBody, createStudent)
  router.put('/:id', validateUpdateStudentBody, updateStudent)
  router.patch('/:id/status', updateStudentStatus)
  router.delete('/:id', deleteStudent)

  return router
}

module.exports = { createStudentRouter }
