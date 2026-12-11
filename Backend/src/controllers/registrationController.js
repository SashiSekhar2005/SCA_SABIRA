const { paginateArray } = require('../utils/pagination')

async function sendMailWithTimeout(mailPromise) {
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
  const result = await Promise.race([mailPromise, timeoutPromise])
  clearTimeout(timer)
  return result
}

function createRegistration({ registrationModel, cloudinaryService, mailerService }) {
  return async (req, res, next) => {
    try {
      const payload = { ...req.validatedBody }
      const files = req.files || {}

      if (files.photo?.[0]) {
        const up = await cloudinaryService.uploadBuffer(files.photo[0].buffer, {
          folder: 'sca/registrations/photos',
          resourceType: 'image',
          filename: files.photo[0].originalname,
        })
        payload.photoUrl = up.url
        payload.photoPublicId = up.publicId
      }

      if (files.signature?.[0]) {
        const up = await cloudinaryService.uploadBuffer(files.signature[0].buffer, {
          folder: 'sca/registrations/signatures',
          resourceType: 'image',
          filename: files.signature[0].originalname,
        })
        payload.signatureUrl = up.url
        payload.signaturePublicId = up.publicId
      }

      if (files.aadhaar?.[0]) {
        const isPdf = files.aadhaar[0].mimetype === 'application/pdf'
        const up = await cloudinaryService.uploadBuffer(files.aadhaar[0].buffer, {
          folder: 'sca/registrations/aadhaar',
          resourceType: isPdf ? 'raw' : 'image',
          filename: files.aadhaar[0].originalname,
        })
        payload.aadhaarUrl = up.url
        payload.aadhaarPublicId = up.publicId
      }

      if (payload.transactionId && payload.paymentAmount > 0) {
        payload.paymentDate = new Date()
      }

      const registration = await registrationModel.createRegistration(payload)

      let emailNotification = { sent: false, reason: 'Mailer not configured' }
      if (mailerService && typeof mailerService.sendRegistrationSubmittedEmail === 'function' && registration.email) {
        const mailPromise = mailerService
          .sendRegistrationSubmittedEmail({ registration })
          .catch((mailErr) => {
            console.error('[Mailer] Registration submitted email failed:', mailErr.message)
            return { sent: false, reason: mailErr.message }
          })
        emailNotification = await sendMailWithTimeout(mailPromise)
      }

      return res.status(201).json({
        message: 'Student registration submitted successfully',
        registration,
        emailNotification,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function checkRegistrationStatus({ registrationModel }) {
  return async (req, res, next) => {
    try {
      const registrationNo = req.query?.registrationNo || req.body?.registrationNo
      const dobOrMobile =
        req.query?.dobOrMobile ||
        req.query?.dob ||
        req.query?.mobile ||
        req.body?.dobOrMobile

      if (!registrationNo || !dobOrMobile) {
        return res.status(400).json({
          error: 'Registration Number and Date of Birth (or Mobile) are required',
        })
      }

      const registration = await registrationModel.findByLookup({
        registrationNo,
        dobOrMobile,
      })

      if (!registration) {
        return res.status(404).json({
          error: 'No registration found matching that Registration Number and DOB/Mobile',
        })
      }

      return res.status(200).json({ registration })
    } catch (error) {
      return next(error)
    }
  }
}

function listRegistrations({ registrationModel }) {
  return async (req, res, next) => {
    try {
      const allRegistrations = await registrationModel.listRegistrations()
      const { items: registrations, pagination } = paginateArray(allRegistrations, req.query)
      return res.status(200).json({ registrations, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function updateRegistrationStatus({ registrationModel, cloudinaryService, mailerService }) {
  return async (req, res, next) => {
    try {
      const existing = await registrationModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Registration not found' })
      }

      const body = req.body || {}
      const updates = {}

      if (body.status !== undefined) updates.status = body.status
      if (body.paymentStatus !== undefined) updates.paymentStatus = body.paymentStatus
      if (body.paymentAmount !== undefined) updates.paymentAmount = Number(body.paymentAmount) || 0
      if (body.transactionId !== undefined) updates.transactionId = String(body.transactionId).trim()
      if (body.paymentReceiptNo !== undefined) updates.paymentReceiptNo = String(body.paymentReceiptNo).trim()
      if (body.paymentStatus === 'Paid' && !existing.paymentDate) {
        updates.paymentDate = new Date()
      }
      if (body.eraUserId !== undefined) updates.eraUserId = String(body.eraUserId).trim()
      if (body.eraPassword !== undefined) updates.eraPassword = String(body.eraPassword).trim()
      if (body.admitCardReady !== undefined) {
        updates.admitCardReady =
          String(body.admitCardReady) === 'true' || body.admitCardReady === true
      }
      if (body.rollNumber !== undefined) updates.rollNumber = String(body.rollNumber).trim()
      if (body.examDate !== undefined) updates.examDate = String(body.examDate).trim()
      if (body.examCenter !== undefined) updates.examCenter = String(body.examCenter).trim()
      if (body.certificateReady !== undefined) {
        updates.certificateReady =
          String(body.certificateReady) === 'true' || body.certificateReady === true
      }
      if (body.certificateNo !== undefined) updates.certificateNo = String(body.certificateNo).trim()
      if (body.remarks !== undefined) updates.remarks = String(body.remarks).trim()

      if (req.file) {
        const isPdf = req.file.mimetype === 'application/pdf'
        const up = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/registrations/certificates',
          resourceType: isPdf ? 'raw' : 'image',
          filename: req.file.originalname,
        })
        if (existing.certificatePublicId) {
          await cloudinaryService.deleteAsset(existing.certificatePublicId, 'image').catch(() => {})
        }
        updates.certificateUrl = up.url
        updates.certificatePublicId = up.publicId
        updates.certificateReady = true
      }

      const registration = await registrationModel.updateRegistration(req.params.id, updates)

      const shouldNotify =
        (updates.status && updates.status !== existing.status) ||
        (updates.paymentStatus === 'Paid' && existing.paymentStatus !== 'Paid') ||
        (updates.eraUserId && updates.eraUserId !== existing.eraUserId) ||
        (updates.admitCardReady === true && !existing.admitCardReady) ||
        (updates.certificateReady === true && !existing.certificateReady)

      let emailNotification = { sent: false, reason: 'No status milestone changed' }
      if (
        shouldNotify &&
        mailerService &&
        typeof mailerService.sendRegistrationStatusEmail === 'function' &&
        registration.email
      ) {
        const mailPromise = mailerService
          .sendRegistrationStatusEmail({ registration })
          .catch((mailErr) => {
            console.error('[Mailer] Registration status email failed:', mailErr.message)
            return { sent: false, reason: mailErr.message }
          })
        emailNotification = await sendMailWithTimeout(mailPromise)
      }

      return res.status(200).json({
        message: 'Registration updated successfully',
        registration,
        emailNotification,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function deleteRegistration({ registrationModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await registrationModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Registration not found' })
      }

      const deletes = []
      if (existing.photoPublicId) deletes.push(cloudinaryService.deleteAsset(existing.photoPublicId, 'image'))
      if (existing.signaturePublicId) deletes.push(cloudinaryService.deleteAsset(existing.signaturePublicId, 'image'))
      if (existing.aadhaarPublicId) deletes.push(cloudinaryService.deleteAsset(existing.aadhaarPublicId, 'image'))
      if (existing.certificatePublicId) deletes.push(cloudinaryService.deleteAsset(existing.certificatePublicId, 'image'))
      await Promise.allSettled(deletes)

      await registrationModel.deleteRegistration(req.params.id)
      return res.status(200).json({
        message: 'Registration deleted successfully',
        registration: existing,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createRegistrationController(deps) {
  return {
    createRegistration: createRegistration(deps),
    checkRegistrationStatus: checkRegistrationStatus(deps),
    listRegistrations: listRegistrations(deps),
    updateRegistrationStatus: updateRegistrationStatus(deps),
    deleteRegistration: deleteRegistration(deps),
  }
}

module.exports = {
  createRegistration,
  checkRegistrationStatus,
  listRegistrations,
  updateRegistrationStatus,
  deleteRegistration,
  createRegistrationController,
}
