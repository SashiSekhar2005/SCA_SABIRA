const { paginateArray } = require('../utils/pagination')

function listCourses({ courseModel }) {
  return async (req, res, next) => {
    try {
      const { category, featured } = req.query || {}
      const allCourses = await courseModel.listCourses({
        category,
        featured: featured !== undefined ? featured === 'true' : undefined,
      })
      const { items: courses, pagination } = paginateArray(allCourses, req.query)
      return res.status(200).json({ courses, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function getCourse({ courseModel, materialModel }) {
  return async (req, res, next) => {
    try {
      const course = await courseModel.findById(req.params.id)
      if (!course) {
        return res.status(404).json({ error: 'Course not found' })
      }
      const materials = materialModel
        ? await materialModel.listMaterials({ courseId: course.id })
        : []
      return res.status(200).json({ course, materials })
    } catch (error) {
      return next(error)
    }
  }
}

function createCourse({ courseModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const payload = { ...req.validatedBody }
      let imageUrl = ''
      let cloudinaryPublicId = ''

      if (req.file) {
        const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/courses',
          resourceType: 'image',
          filename: req.file.originalname,
        })
        imageUrl = uploaded.url
        cloudinaryPublicId = uploaded.publicId
      }

      const course = await courseModel.createCourse({
        ...payload,
        imageUrl,
        cloudinaryPublicId,
        createdBy: req.user.email,
      })

      return res.status(201).json({
        message: 'Course created successfully',
        course,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function updateCourse({ courseModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await courseModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Course not found' })
      }

      const updates = { ...req.validatedBody }
      if (req.file) {
        const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/courses',
          resourceType: 'image',
          filename: req.file.originalname,
        })
        if (existing.cloudinaryPublicId) {
          await cloudinaryService.deleteAsset(existing.cloudinaryPublicId, 'image')
        }
        updates.imageUrl = uploaded.url
        updates.cloudinaryPublicId = uploaded.publicId
      }

      const course = await courseModel.updateCourse(req.params.id, updates)
      return res.status(200).json({
        message: 'Course updated successfully',
        course,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function deleteCourse({ courseModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const course = await courseModel.findById(req.params.id)
      if (!course) {
        return res.status(404).json({ error: 'Course not found' })
      }

      if (course.cloudinaryPublicId) {
        await cloudinaryService.deleteAsset(course.cloudinaryPublicId, 'image')
      }
      await courseModel.deleteCourse(req.params.id)

      return res.status(200).json({
        message: 'Course deleted successfully',
        course,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createCourseController(deps) {
  return {
    listCourses: listCourses(deps),
    getCourse: getCourse(deps),
    createCourse: createCourse(deps),
    updateCourse: updateCourse(deps),
    deleteCourse: deleteCourse(deps),
  }
}

module.exports = {
  listCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  createCourseController,
}
