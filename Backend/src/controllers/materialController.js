const { paginateArray } = require('../utils/pagination')

function listMaterials({ materialModel }) {
  return async (req, res, next) => {
    try {
      const { courseId, course, category } = req.query || {}

      if (req.user?.role === 'student') {
        const allMaterials = await materialModel.listMaterials({
          course: req.user.course,
          category,
        })
        const { items: materials, pagination } = paginateArray(allMaterials, req.query)
        return res.status(200).json({ materials, pagination })
      }

      const allMaterials = await materialModel.listMaterials({
        courseId,
        course,
        category,
      })
      const { items: materials, pagination } = paginateArray(allMaterials, req.query)
      return res.status(200).json({ materials, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function uploadMaterial({ materialModel, courseModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const { title, description, courseId, course, category } = req.validatedBody

      let resolvedCourseTitle = course
      let resolvedCourseId = courseId

      if (courseId && courseModel) {
        const foundCourse = await courseModel.findById(courseId)
        if (!foundCourse) {
          return res.status(404).json({ error: 'Selected course not found' })
        }
        resolvedCourseTitle = foundCourse.title
        resolvedCourseId = foundCourse.id
      }

      const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
        folder: 'sca/study-materials',
        resourceType: 'auto',
        filename: req.file.originalname,
      })

      const material = await materialModel.createMaterial({
        title,
        description,
        courseId: resolvedCourseId,
        course: resolvedCourseTitle,
        category,
        fileUrl: uploaded.url,
        cloudinaryPublicId: uploaded.publicId,
        resourceType: uploaded.resourceType || 'raw',
        fileFormat: uploaded.format || '',
        fileSize: uploaded.bytes || req.file.size || 0,
        uploadedBy: req.user.email,
      })

      return res.status(201).json({
        message: 'Study material uploaded to Cloudinary',
        material,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function updateMaterial({ materialModel, courseModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await materialModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Study material not found' })
      }

      const { title, description, courseId, course, category } = req.validatedBody
      let resolvedCourseTitle = course || existing.course
      let resolvedCourseId = courseId

      if (courseId && courseModel) {
        const foundCourse = await courseModel.findById(courseId)
        if (!foundCourse) {
          return res.status(404).json({ error: 'Selected course not found' })
        }
        resolvedCourseTitle = foundCourse.title
        resolvedCourseId = foundCourse.id
      }

      const updates = {
        title,
        description,
        courseId: resolvedCourseId,
        course: resolvedCourseTitle,
        category,
      }

      if (req.file) {
        const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/study-materials',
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
        updates.fileFormat = uploaded.format || ''
        updates.fileSize = uploaded.bytes || req.file.size || 0
      }

      const material = await materialModel.updateMaterial(req.params.id, updates)
      return res.status(200).json({
        message: 'Study material updated successfully',
        material,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function deleteMaterial({ materialModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const material = await materialModel.findById(req.params.id)
      if (!material) {
        return res.status(404).json({ error: 'Study material not found' })
      }

      await cloudinaryService.deleteAsset(
        material.cloudinaryPublicId,
        material.resourceType || 'raw'
      )
      await materialModel.deleteMaterial(req.params.id)

      return res.status(200).json({
        message: 'Study material deleted successfully',
        material,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createMaterialController(deps) {
  return {
    listMaterials: listMaterials(deps),
    uploadMaterial: uploadMaterial(deps),
    updateMaterial: updateMaterial(deps),
    deleteMaterial: deleteMaterial(deps),
  }
}

module.exports = {
  listMaterials,
  uploadMaterial,
  updateMaterial,
  deleteMaterial,
  createMaterialController,
}
