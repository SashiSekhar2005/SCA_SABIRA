const { verifyAccessToken } = require('../utils/crypto')

function createAuthMiddleware({ adminModel, studentModel, jwtSecret }) {
  async function authenticate(req, res, next) {
    try {
      const authHeader = req.headers.authorization
      if (typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authorization Bearer token is required' })
      }

      const token = authHeader.slice('Bearer '.length).trim()
      const result = verifyAccessToken(token, jwtSecret)
      if (!result.valid) {
        return res.status(401).json({ error: result.reason || 'Invalid or expired token' })
      }

      const { sub, role, tokenVersion, email } = result.payload

      if (role === 'admin') {
        const activeAdmin = await adminModel.getAdmin()
        if (
          !activeAdmin ||
          sub !== activeAdmin.id ||
          email !== activeAdmin.email ||
          tokenVersion !== activeAdmin.tokenVersion
        ) {
          return res.status(401).json({ error: 'Token has been revoked. Please log in again.' })
        }
        req.user = activeAdmin
        return next()
      }

      if (role === 'student' && studentModel) {
        const activeStudent = await studentModel.findById(sub)
        if (
          !activeStudent ||
          !activeStudent.isActive ||
          tokenVersion !== activeStudent.tokenVersion
        ) {
          return res.status(401).json({ error: 'Student session is invalid or inactive.' })
        }
        req.user = activeStudent
        return next()
      }

      return res.status(401).json({ error: 'Invalid token role' })
    } catch (error) {
      return next(error)
    }
  }

  function requireRoles(...roles) {
    return (req, res, next) => {
      if (!req.user || !roles.includes(req.user.role)) {
        return res.status(403).json({
          error: `Access denied. Required role: ${roles.join(' or ')}`,
        })
      }
      return next()
    }
  }

  return {
    authenticate,
    requireAdmin: requireRoles('admin'),
    requireStudent: requireRoles('student'),
    requireRoles,
  }
}

module.exports = { createAuthMiddleware }
