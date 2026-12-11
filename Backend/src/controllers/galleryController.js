const { paginateArray } = require('../utils/pagination')

function listPhotos({ galleryModel }) {
  return async (req, res, next) => {
    try {
      const { category } = req.query || {}
      const allPhotos = await galleryModel.listPhotos({ category })
      const { items: photos, pagination } = paginateArray(allPhotos, req.query)
      return res.status(200).json({ photos, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function uploadPhoto({ galleryModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const { title, category, caption } = req.validatedBody
      const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
        folder: 'sca/gallery',
        resourceType: 'image',
        filename: req.file.originalname,
      })

      const photo = await galleryModel.createPhoto({
        title,
        category,
        caption,
        imageUrl: uploaded.url,
        cloudinaryPublicId: uploaded.publicId,
        uploadedBy: req.user.email,
      })

      return res.status(201).json({
        message: 'Gallery photo uploaded to Cloudinary',
        photo,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function updatePhoto({ galleryModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await galleryModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Gallery photo not found' })
      }

      const updates = { ...req.validatedBody }
      if (req.file) {
        const uploaded = await cloudinaryService.uploadBuffer(req.file.buffer, {
          folder: 'sca/gallery',
          resourceType: 'image',
          filename: req.file.originalname,
        })
        if (existing.cloudinaryPublicId) {
          await cloudinaryService.deleteAsset(existing.cloudinaryPublicId, 'image')
        }
        updates.imageUrl = uploaded.url
        updates.cloudinaryPublicId = uploaded.publicId
      }

      const photo = await galleryModel.updatePhoto(req.params.id, updates)
      return res.status(200).json({
        message: 'Gallery photo updated successfully',
        photo,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function deletePhoto({ galleryModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const photo = await galleryModel.findById(req.params.id)
      if (!photo) {
        return res.status(404).json({ error: 'Gallery photo not found' })
      }

      await cloudinaryService.deleteAsset(photo.cloudinaryPublicId, 'image')
      await galleryModel.deletePhoto(req.params.id)

      return res.status(200).json({
        message: 'Gallery photo deleted successfully',
        photo,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createGalleryController(deps) {
  return {
    listPhotos: listPhotos(deps),
    uploadPhoto: uploadPhoto(deps),
    updatePhoto: updatePhoto(deps),
    deletePhoto: deletePhoto(deps),
  }
}

module.exports = {
  listPhotos,
  uploadPhoto,
  updatePhoto,
  deletePhoto,
  createGalleryController,
}
