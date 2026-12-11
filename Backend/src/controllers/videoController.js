const { paginateArray } = require('../utils/pagination')

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return ''
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function cloudinaryVideoThumbnail(videoUrl) {
  if (!videoUrl) return ''
  return videoUrl.replace(/\.[^/.]+$/, '.jpg')
}

function youtubeThumbnail(youtubeId) {
  if (!youtubeId) return ''
  return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
}

function listVideos({ videoModel }) {
  return async (req, res, next) => {
    try {
      const { section, category, course, sourceType } = req.query || {}
      const allVideos = await videoModel.listVideos({ section, category, course, sourceType })
      const { items: videos, pagination } = paginateArray(allVideos, req.query)
      return res.status(200).json({ videos, pagination })
    } catch (error) {
      return next(error)
    }
  }
}

function getUploadSignature({ cloudinaryService }) {
  return (req, res, next) => {
    try {
      const folder = req.query?.folder === 'thumbnail' ? 'sca/video-thumbnails' : 'sca/videos'
      const sig = cloudinaryService.getUploadSignature({ folder })
      return res.status(200).json(sig)
    } catch (error) {
      return next(error)
    }
  }
}

function uploadVideo({ videoModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const {
        title,
        description,
        section,
        category,
        course,
        isFeatured,
        sourceType,
        youtubeUrl,
        youtubeId,
        videoUrl,
        thumbnailUrl,
        cloudinaryPublicId,
        duration,
      } = req.validatedBody

      const videoFile = req.files?.video?.[0] || req.file
      const thumbnailFile = req.files?.thumbnail?.[0] || null

      let customThumbnailUrl = thumbnailUrl || ''
      if (thumbnailFile) {
        const thumbUpload = await cloudinaryService.uploadBuffer(thumbnailFile.buffer, {
          folder: 'sca/video-thumbnails',
          resourceType: 'image',
          filename: thumbnailFile.originalname,
        })
        customThumbnailUrl = thumbUpload.url
      }

      if (sourceType === 'youtube') {
        const video = await videoModel.createVideo({
          title,
          description,
          section,
          category,
          course,
          sourceType: 'youtube',
          youtubeUrl,
          youtubeId,
          thumbnailUrl: customThumbnailUrl || youtubeThumbnail(youtubeId),
          duration,
          isFeatured,
          uploadedBy: req.user.email,
        })

        return res.status(201).json({
          message: 'YouTube video added successfully',
          video,
        })
      }

      if (videoUrl) {
        const video = await videoModel.createVideo({
          title,
          description,
          section,
          category,
          course,
          sourceType: 'cloudinary',
          videoUrl,
          thumbnailUrl: customThumbnailUrl || cloudinaryVideoThumbnail(videoUrl),
          cloudinaryPublicId,
          duration,
          isFeatured,
          uploadedBy: req.user.email,
        })

        return res.status(201).json({
          message: 'Video saved successfully',
          video,
        })
      }

      const uploaded = await cloudinaryService.uploadBuffer(videoFile.buffer, {
        folder: 'sca/videos',
        resourceType: 'video',
        filename: videoFile.originalname,
      })

      const video = await videoModel.createVideo({
        title,
        description,
        section,
        category,
        course,
        sourceType: 'cloudinary',
        videoUrl: uploaded.url,
        thumbnailUrl: customThumbnailUrl || cloudinaryVideoThumbnail(uploaded.url),
        cloudinaryPublicId: uploaded.publicId,
        duration: formatDuration(uploaded.duration) || duration,
        isFeatured,
        uploadedBy: req.user.email,
      })

      return res.status(201).json({
        message: 'Video uploaded to Cloudinary',
        video,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function updateVideo({ videoModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await videoModel.findById(req.params.id)
      if (!existing) {
        return res.status(404).json({ error: 'Video not found' })
      }

      const {
        title,
        description,
        section,
        category,
        course,
        isFeatured,
        sourceType,
        youtubeUrl,
        youtubeId,
        duration,
      } = req.validatedBody

      const updates = {
        title,
        description,
        section,
        category,
        course,
        isFeatured,
        sourceType: sourceType || existing.sourceType,
      }

      const videoFile = req.files?.video?.[0] || req.file || null
      const thumbnailFile = req.files?.thumbnail?.[0] || null
      let customThumbnailUrl = ''
      if (thumbnailFile) {
        const thumbUpload = await cloudinaryService.uploadBuffer(thumbnailFile.buffer, {
          folder: 'sca/video-thumbnails',
          resourceType: 'image',
          filename: thumbnailFile.originalname,
        })
        customThumbnailUrl = thumbUpload.url
      }

      if (updates.sourceType === 'youtube') {
        if (existing.cloudinaryPublicId) {
          await cloudinaryService.deleteAsset(existing.cloudinaryPublicId, 'video')
        }
        updates.youtubeUrl = youtubeUrl || existing.youtubeUrl
        updates.youtubeId = youtubeId || existing.youtubeId
        updates.thumbnailUrl =
          customThumbnailUrl || existing.thumbnailUrl || youtubeThumbnail(updates.youtubeId)
        updates.videoUrl = ''
        updates.cloudinaryPublicId = ''
        updates.duration = duration || existing.duration
      } else if (videoFile) {
        const uploaded = await cloudinaryService.uploadBuffer(videoFile.buffer, {
          folder: 'sca/videos',
          resourceType: 'video',
          filename: videoFile.originalname,
        })
        if (existing.cloudinaryPublicId) {
          await cloudinaryService.deleteAsset(existing.cloudinaryPublicId, 'video')
        }
        updates.videoUrl = uploaded.url
        updates.thumbnailUrl = customThumbnailUrl || cloudinaryVideoThumbnail(uploaded.url)
        updates.cloudinaryPublicId = uploaded.publicId
        updates.youtubeUrl = ''
        updates.youtubeId = ''
        updates.duration = formatDuration(uploaded.duration) || duration
      } else if (customThumbnailUrl) {
        updates.thumbnailUrl = customThumbnailUrl
      }

      const video = await videoModel.updateVideo(req.params.id, updates)
      return res.status(200).json({
        message: 'Video updated successfully',
        video,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function deleteVideo({ videoModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const video = await videoModel.findById(req.params.id)
      if (!video) {
        return res.status(404).json({ error: 'Video not found' })
      }

      if (video.cloudinaryPublicId) {
        await cloudinaryService.deleteAsset(video.cloudinaryPublicId, 'video')
      }
      await videoModel.deleteVideo(req.params.id)

      return res.status(200).json({
        message: 'Video deleted successfully',
        video,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createVideoController(deps) {
  return {
    listVideos: listVideos(deps),
    getUploadSignature: getUploadSignature(deps),
    uploadVideo: uploadVideo(deps),
    updateVideo: updateVideo(deps),
    deleteVideo: deleteVideo(deps),
  }
}

module.exports = {
  listVideos,
  getUploadSignature,
  uploadVideo,
  updateVideo,
  deleteVideo,
  createVideoController,
}
