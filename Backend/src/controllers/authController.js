const { createAccessToken } = require('../utils/crypto')

function issueToken(user, jwtSecret, jwtExpiresIn) {
  const payload =
    user.role === 'student'
      ? {
          sub: user.id,
          studentId: user.studentId,
          course: user.course,
          role: user.role,
          tokenVersion: user.tokenVersion,
        }
      : {
          sub: user.id,
          email: user.email,
          role: user.role,
          tokenVersion: user.tokenVersion,
        }

  return createAccessToken(payload, jwtSecret, jwtExpiresIn)
}

function login({ adminModel, jwtSecret, jwtExpiresIn }) {
  return async (req, res, next) => {
    try {
      const { email, password } = req.validatedBody
      const admin = await adminModel.verifyCredentials(email, password)

      if (!admin) {
        return res.status(401).json({ error: 'Invalid email or password' })
      }

      const token = issueToken(admin, jwtSecret, jwtExpiresIn)
      return res.status(200).json({
        token,
        expiresIn: jwtExpiresIn,
        user: admin,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function studentLogin({ studentModel, jwtSecret, jwtExpiresIn }) {
  return async (req, res, next) => {
    try {
      const { identifier, password } = req.validatedBody
      const student = await studentModel.verifyCredentials(identifier, password)

      if (!student) {
        return res.status(401).json({ error: 'Invalid Student ID/email or password' })
      }

      const token = issueToken(student, jwtSecret, jwtExpiresIn)
      return res.status(200).json({
        token,
        expiresIn: jwtExpiresIn,
        user: student,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function getMe() {
  return (req, res) => {
    return res.status(200).json({ user: req.user })
  }
}

function replaceCredentials({ adminModel, jwtSecret, jwtExpiresIn }) {
  return async (req, res, next) => {
    try {
      const { currentPassword, newEmail, newPassword, newName } = req.validatedBody
      const verified = await adminModel.verifyCredentials(req.user.email, currentPassword)

      if (!verified) {
        return res.status(401).json({ error: 'Current password is incorrect' })
      }

      const updatedAdmin = await adminModel.replaceCredentials({
        newEmail,
        newPassword,
        newName,
      })
      const token = issueToken(updatedAdmin, jwtSecret, jwtExpiresIn)

      return res.status(200).json({
        message: 'Admin credentials updated successfully',
        token,
        expiresIn: jwtExpiresIn,
        user: updatedAdmin,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function logout({ adminModel }) {
  return async (_req, res, next) => {
    try {
      await adminModel.revokeTokens()
      return res.status(200).json({ message: 'Logged out successfully' })
    } catch (error) {
      return next(error)
    }
  }
}

function studentLogout({ studentModel }) {
  return async (req, res, next) => {
    try {
      await studentModel.revokeTokens(req.user.id)
      return res.status(200).json({ message: 'Student logged out successfully' })
    } catch (error) {
      return next(error)
    }
  }
}

function createAuthController(deps) {
  return {
    login: login(deps),
    studentLogin: studentLogin(deps),
    getMe: getMe(),
    replaceCredentials: replaceCredentials(deps),
    logout: logout(deps),
    studentLogout: studentLogout(deps),
  }
}

module.exports = {
  login,
  studentLogin,
  getMe,
  replaceCredentials,
  logout,
  studentLogout,
  createAuthController,
}
