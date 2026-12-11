const { paginateArray } = require('../utils/pagination')

function listCertificates({ certificateModel }) {
  return async (req, res, next) => {
    try {
      const { studentId, course } = req.query || {}

      if (req.user?.role === 'student') {
        const allCerts = await certificateModel.listCertificates({
          studentId: req.user.studentId,
        })
        const { items: certificates, pagination } = paginateArray(allCerts, req.query)
        return res.status(200).json({ certificates, pagination })
      }

      const allCerts = await certificateModel.listCertificates({ studentId, course })
      const { items: certificates, pagination } = paginateArray(allCerts, req.query)
      return res.status(200).json({ certificates, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function uploadCertificate({ certificateModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
        folder: 'sca/certificates',
        resourceType: 'auto',
        filename: req.file.originalname,
      })

      const certificate = await certificateModel.createCertificate({
        ...req.validatedBody,
        fileUrl: uploaded.url,
        cloudinaryPublicId: uploaded.publicId,
        resourceType: uploaded.resourceType || 'raw',
        uploadedBy: req.user.email,
      })

      return res.status(201).json({
        message: 'Certificate issued and uploaded successfully',
        certificate,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function updateCertificate({ certificateModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await certificateModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Certificate not found' })
      }

      const updates = { ...req.validatedBody }
      if (!updates.certificateNo) {
        delete updates.certificateNo
      }

      if (req.file) {
        const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/certificates',
          resourceType: 'auto',
          filename: req.file.originalname,
        })
        if (existing.cloudinaryPublicId) {
          await cloudinaryService.deleteAsset(
            existing.cloudinaryPublicId,
            existing.resourceType || 'raw'
          )
        }
        updates.fileUrl = uploaded.url
        updates.cloudinaryPublicId = uploaded.publicId
        updates.resourceType = uploaded.resourceType || 'raw'
      }

      const certificate = await certificateModel.updateCertificate(req.params.id, updates)
      return res.status(200).json({
        message: 'Certificate updated successfully',
        certificate,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function deleteCertificate({ certificateModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const certificate = await certificateModel.findById(req.params.id)
      if (!certificate) {
        return res.status(404).json({ error: 'Certificate not found' })
      }

      if (certificate.cloudinaryPublicId) {
        await cloudinaryService.deleteAsset(
          certificate.cloudinaryPublicId,
          certificate.resourceType || 'raw'
        )
      }
      await certificateModel.deleteCertificate(req.params.id)

      return res.status(200).json({
        message: 'Certificate deleted successfully',
        certificate,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createCertificateController(deps) {
  return {
    listCertificates: listCertificates(deps),
    uploadCertificate: uploadCertificate(deps),
    updateCertificate: updateCertificate(deps),
    deleteCertificate: deleteCertificate(deps),
  }
}

module.exports = {
  listCertificates,
  uploadCertificate,
  updateCertificate,
  deleteCertificate,
  createCertificateController,
}
