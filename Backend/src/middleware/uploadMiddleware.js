const multer = require('multer')

const MATERIAL_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain',
  'application/zip',
  'application/x-zip-compressed',
  'image/jpeg',
  'image/png',
  'image/webp',
])

const VIDEO_MIME_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/x-matroska',
  'video/x-msvideo',
])

const IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
])

function createUploader({ allowedMimeTypes, maxSizeBytes, fieldName, label }) {
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxSizeBytes },
    fileFilter: (_req, file, cb) => {
      if (!allowedMimeTypes.has(file.mimetype)) {
        const err = new Error(`Unsupported ${label} file type: ${file.mimetype}`)
        err.statusCode = 400
        return cb(err)
      }
      return cb(null, true)
    },
  })

  return (req, res, next) => {
    upload.single(fieldName)(req, res, (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          return res.status(400).json({ error: err.message })
        }
        return res.status(err.statusCode || 400).json({ error: err.message })
      }
      return next()
    })
  }
}

const uploadMaterialFile = createUploader({
  allowedMimeTypes: MATERIAL_MIME_TYPES,
  maxSizeBytes: 25 * 1024 * 1024, // 25 MB
  fieldName: 'file',
  label: 'study material',
})

const uploadVideoFile = createUploader({
  allowedMimeTypes: VIDEO_MIME_TYPES,
  maxSizeBytes: 150 * 1024 * 1024, // 150 MB
  fieldName: 'video',
  label: 'video',
})

const uploadCourseImage = createUploader({
  allowedMimeTypes: IMAGE_MIME_TYPES,
  maxSizeBytes: 10 * 1024 * 1024, // 10 MB
  fieldName: 'image',
  label: 'course image',
})

function uploadVideoWithThumbnail(req, res, next) {
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 150 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (file.fieldname === 'video' && !VIDEO_MIME_TYPES.has(file.mimetype)) {
        const err = new Error(`Unsupported video file type: ${file.mimetype}`)
        err.statusCode = 400
        return cb(err)
      }
      if (file.fieldname === 'thumbnail' && !IMAGE_MIME_TYPES.has(file.mimetype)) {
        const err = new Error(`Unsupported thumbnail image type: ${file.mimetype}`)
        err.statusCode = 400
        return cb(err)
      }
      return cb(null, true)
    },
  })

  upload.fields([
    { name: 'video', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 },
  ])(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: err.message })
      }
      return res.status(err.statusCode || 400).json({ error: err.message })
    }
    return next()
  })
}

function uploadRegistrationDocs(req, res, next) {
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (file.fieldname === 'aadhaar') {
        if (!IMAGE_MIME_TYPES.has(file.mimetype) && file.mimetype !== 'application/pdf') {
          const err = new Error(`Unsupported Aadhaar file type: ${file.mimetype}`)
          err.statusCode = 400
          return cb(err)
        }
        return cb(null, true)
      }
      if (!IMAGE_MIME_TYPES.has(file.mimetype)) {
        const err = new Error(`Unsupported ${file.fieldname} image type: ${file.mimetype}`)
        err.statusCode = 400
        return cb(err)
      }
      return cb(null, true)
    },
  })

  upload.fields([
    { name: 'photo', maxCount: 1 },
    { name: 'signature', maxCount: 1 },
    { name: 'aadhaar', maxCount: 1 },
  ])(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: err.message })
      }
      return res.status(err.statusCode || 400).json({ error: err.message })
    }
    return next()
  })
}

function uploadSettingsAssets(req, res, next) {
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (!IMAGE_MIME_TYPES.has(file.mimetype)) {
        const err = new Error(`Unsupported ${file.fieldname} image type: ${file.mimetype}`)
        err.statusCode = 400
        return cb(err)
      }
      return cb(null, true)
    },
  })

  upload.fields([
    { name: 'paymentScanner', maxCount: 1 },
    { name: 'digitalSignature', maxCount: 1 },
    { name: 'stamp', maxCount: 1 },
  ])(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: err.message })
      }
      return res.status(err.statusCode || 400).json({ error: err.message })
    }
    return next()
  })
}

module.exports = {
  uploadMaterialFile,
  uploadVideoFile,
  uploadCourseImage,
  uploadVideoWithThumbnail,
  uploadRegistrationDocs,
  uploadSettingsAssets,
}
