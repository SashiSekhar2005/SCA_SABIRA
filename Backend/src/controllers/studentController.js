function createStudent({ studentModel, mailerService }) {
  return async (req, res, next) => {
    try {
      const student = await studentModel.createStudent({
        ...req.validatedBody,
        createdBy: req.user.email,
      })

      let emailNotification = { sent: false, reason: 'No student email provided' }
      if (mailerService && student.email) {
        const mailPromise = mailerService
          .sendStudentWelcomeEmail({ student })
          .catch((mailErr) => {
            console.error('[Mailer] Student welcome email failed:', mailErr.message)
            return { sent: false, reason: mailErr.message }
          })

        let timer
        const timeoutPromise = new Promise((resolve) => {
          timer = setTimeout(
            () =>
              resolve({
                sent: false,
                queued: true,
                reason: 'Email delivery is continuing in background',
              }),
            800
          )
        })

        emailNotification = await Promise.race([mailPromise, timeoutPromise])
        clearTimeout(timer)
      }

      return res.status(201).json({
        message: 'Student ID created successfully',
        student,
        emailNotification,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function listStudents({ studentModel }) {
  return async (_req, res, next) => {
    try {
      const students = await studentModel.listStudents()
      return res.status(200).json({ students })
    } catch (error) {
      return next(error)
    }
  }
}

function updateStudent({ studentModel }) {
  return async (req, res, next) => {
    try {
      const student = await studentModel.updateStudent(req.params.id, req.validatedBody)
      if (!student) {
        return res.status(404).json({ error: 'Student not found' })
      }
      return res.status(200).json({
        message: 'Student updated successfully',
        student,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function updateStudentStatus({ studentModel }) {
  return async (req, res, next) => {
    try {
      const { isActive } = req.body || {}
      if (typeof isActive !== 'boolean') {
        return res.status(400).json({ error: 'isActive boolean is required' })
      }
      const student = await studentModel.updateStatus(req.params.id, isActive)
      if (!student) {
        return res.status(404).json({ error: 'Student not found' })
      }
      return res.status(200).json({ student })
    } catch (error) {
      return next(error)
    }
  }
}

function deleteStudent({ studentModel }) {
  return async (req, res, next) => {
    try {
      const deleted = await studentModel.deleteStudent(req.params.id)
      if (!deleted) {
        return res.status(404).json({ error: 'Student not found' })
      }
      return res.status(200).json({ message: 'Student deleted successfully', student: deleted })
    } catch (error) {
      return next(error)
    }
  }
}

function createStudentController(deps) {
  return {
    createStudent: createStudent(deps),
    listStudents: listStudents(deps),
    updateStudent: updateStudent(deps),
    updateStudentStatus: updateStudentStatus(deps),
    deleteStudent: deleteStudent(deps),
  }
}

module.exports = {
  createStudent,
  listStudents,
  updateStudent,
  updateStudentStatus,
  deleteStudent,
  createStudentController,
}
