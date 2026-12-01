const express = require('express')
const { uploadCourseImage } = require('../middleware/uploadMiddleware')
const { validateCreateCourseBody } = require('../middleware/validate')

function createCourseRouter({ courseController, authMiddleware }) {
  const router = express.Router()
  const { listCourses, getCourse, createCourse, updateCourse, deleteCourse } = courseController
  const { authenticate, requireAdmin } = authMiddleware

  router.get('/', listCourses)
  router.get('/:id', getCourse)

  router.post(
    '/',
    authenticate,
    requireAdmin,
    uploadCourseImage,
    validateCreateCourseBody,
    createCourse
  )

  router.put(
    '/:id',
    authenticate,
    requireAdmin,
    uploadCourseImage,
    validateCreateCourseBody,
    updateCourse
  )

  router.delete('/:id', authenticate, requireAdmin, deleteCourse)

  return router
}

module.exports = { createCourseRouter }
