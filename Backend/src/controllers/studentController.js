const { paginateArray } = require('../utils/pagination')
const { syncMissingApprovedRegistrations } = require('./registrationController')

async function uploadStudentFiles(files = {}, cloudinaryService) {
  const uploaded = {}
  if (!cloudinaryService) return uploaded

  if (files.photo?.[0]) {
    const up = await cloudinaryService.uploadBuffer(files.photo[0].buffer, {
      folder: 'sca/students/photos',
      resourceType: 'image',
      filename: files.photo[0].originalname,
    })
    uploaded.photoUrl = up.url
    uploaded.photoPublicId = up.publicId
  }

  if (files.signature?.[0]) {
    const up = await cloudinaryService.uploadBuffer(files.signature[0].buffer, {
      folder: 'sca/students/signatures',
      resourceType: 'image',
      filename: files.signature[0].originalname,
    })
    uploaded.signatureUrl = up.url
    uploaded.signaturePublicId = up.publicId
  }

  if (files.aadhaar?.[0]) {
    const isPdf = files.aadhaar[0].mimetype === 'application/pdf'
    const up = await cloudinaryService.uploadBuffer(files.aadhaar[0].buffer, {
      folder: 'sca/students/aadhaar',
      resourceType: isPdf ? 'raw' : 'image',
      filename: files.aadhaar[0].originalname,
    })
    uploaded.aadhaarUrl = up.url
    uploaded.aadhaarPublicId = up.publicId
  }

  return uploaded
}

function createStudent({ studentModel, mailerService, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const fileUploads = await uploadStudentFiles(req.files, cloudinaryService)
      const student = await studentModel.createStudent({
        ...req.validatedBody,
        ...fileUploads,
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

function listStudents({ studentModel, registrationModel }) {
  return async (req, res, next) => {
    try {
      await syncMissingApprovedRegistrations({ registrationModel, studentModel })
      const allStudents = await studentModel.listStudents()
      const { items: students, pagination } = paginateArray(allStudents, req.query)
      return res.status(200).json({ students, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function updateStudent({ studentModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const fileUploads = await uploadStudentFiles(req.files, cloudinaryService)
      const student = await studentModel.updateStudent(req.params.id, {
        ...req.validatedBody,
        ...fileUploads,
      })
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
