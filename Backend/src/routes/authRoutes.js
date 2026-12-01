const express = require('express')
const {
  validateLoginBody,
  validateStudentLoginBody,
  validateReplaceCredentialsBody,
} = require('../middleware/validate')

function createAuthRouter({ authController, authMiddleware }) {
  const router = express.Router()
  const {
    login,
    studentLogin,
    getMe,
    replaceCredentials,
    logout,
    studentLogout,
  } = authController
  const { authenticate, requireAdmin, requireStudent } = authMiddleware

  // Admin auth routes
  router.post('/login', validateLoginBody, login)
  router.get('/me', authenticate, requireAdmin, getMe)
  router.put(
    '/credentials',
    authenticate,
    requireAdmin,
    validateReplaceCredentialsBody,
    replaceCredentials
  )
  router.post('/logout', authenticate, requireAdmin, logout)

  // Student auth routes
  router.post('/student/login', validateStudentLoginBody, studentLogin)
  router.get('/student/me', authenticate, requireStudent, getMe)
  router.post('/student/logout', authenticate, requireStudent, studentLogout)

  return router
}

module.exports = { createAuthRouter }
