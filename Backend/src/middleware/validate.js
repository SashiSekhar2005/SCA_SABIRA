const { EMAIL_REGEX } = require('../config/env')

const MATERIAL_CATEGORIES = ['Notes', 'Assignment', 'Lab Guide', 'Syllabus']
const VIDEO_SECTIONS = ['Studio', 'Academy']
const GALLERY_CATEGORIES = ['Computer Lab', 'Creative Studio', 'Events']

function validationError(res, details) {
  return res.status(400).json({
    error: 'Validation failed',
    details,
  })
}

function validateLoginBody(req, res, next) {
  const { email, password } = req.body || {}
  const details = []

  if (typeof email !== 'string' || !email.trim()) {
    details.push('email is required')
  } else if (!EMAIL_REGEX.test(email.trim())) {
    details.push('email must be a valid email address')
  }

  if (typeof password !== 'string' || !password) {
    details.push('password is required')
  } else if (password.length > 128) {
    details.push('password must not exceed 128 characters')
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    email: email.trim().toLowerCase(),
    password,
  }
  return next()
}

function validateStudentLoginBody(req, res, next) {
  const { studentId, email, identifier, password } = req.body || {}
  const loginId = identifier ?? studentId ?? email
  const details = []

  if (typeof loginId !== 'string' || !loginId.trim()) {
    details.push('studentId (or email) is required')
  }

  if (typeof password !== 'string' || !password) {
    details.push('password is required')
  } else if (password.length > 128) {
    details.push('password must not exceed 128 characters')
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    identifier: loginId.trim(),
    password,
  }
  return next()
}

function validateReplaceCredentialsBody(req, res, next) {
  const { currentPassword, newEmail, newPassword, newName } = req.body || {}
  const details = []

  if (typeof currentPassword !== 'string' || !currentPassword) {
    details.push('currentPassword is required')
  }

  const hasEmail = newEmail !== undefined
  const hasPassword = newPassword !== undefined
  const hasName = newName !== undefined

  if (!hasEmail && !hasPassword && !hasName) {
    details.push('Provide at least one field to update: newEmail, newPassword, or newName')
  }

  if (hasEmail) {
    if (typeof newEmail !== 'string' || !EMAIL_REGEX.test(newEmail.trim())) {
      details.push('newEmail must be a valid email address')
    }
  }

  if (hasPassword) {
    if (typeof newPassword !== 'string' || newPassword.length < 8) {
      details.push('newPassword must be at least 8 characters long')
    } else if (newPassword.length > 128) {
      details.push('newPassword must not exceed 128 characters')
    } else if (newPassword === currentPassword) {
      details.push('newPassword must be different from currentPassword')
    }
  }

  if (hasName) {
    if (typeof newName !== 'string' || newName.trim().length < 2 || newName.trim().length > 80) {
      details.push('newName must be between 2 and 80 characters')
    }
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    currentPassword,
    newEmail: hasEmail ? newEmail.trim().toLowerCase() : undefined,
    newPassword: hasPassword ? newPassword : undefined,
    newName: hasName ? newName.trim() : undefined,
  }
  return next()
}

function validateCreateStudentBody(req, res, next) {
  const { studentId, name, email, phone, parentName, parentPhone, course, batch, password } = req.body || {}
  const details = []

  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    details.push('name must be between 2 and 80 characters')
  }

  if (typeof course !== 'string' || !course.trim()) {
    details.push('course is required')
  }

  if (typeof password !== 'string' || password.length < 6 || password.length > 128) {
    details.push('password must be between 6 and 128 characters')
  }

  if (studentId !== undefined && studentId !== '') {
    if (typeof studentId !== 'string' || !/^[A-Za-z0-9-_]{4,24}$/.test(studentId.trim())) {
      details.push('studentId must be 4-24 alphanumeric characters (hyphens/underscores allowed)')
    }
  }

  if (email !== undefined && email !== '') {
    if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      details.push('email must be a valid email address')
    }
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    studentId: studentId ? studentId.trim().toUpperCase() : undefined,
    name: name.trim(),
    email: email ? email.trim().toLowerCase() : undefined,
    phone: typeof phone === 'string' ? phone.trim() : '',
    parentName: typeof parentName === 'string' ? parentName.trim() : '',
    parentPhone: typeof parentPhone === 'string' ? parentPhone.trim() : '',
    course: course.trim(),
    batch: typeof batch === 'string' && batch.trim() ? batch.trim() : 'Regular',
    password,
  }
  return next()
}

function validateMaterialUpload(req, res, next) {
  return validateMaterialFields(req, res, next, true)
}

function validateMaterialUpdate(req, res, next) {
  return validateMaterialFields(req, res, next, false)
}

function validateMaterialFields(req, res, next, requireFile) {
  const { title, description, courseId, course, category } = req.body || {}
  const details = []

  if (requireFile && !req.file) {
    details.push('file is required')
  }
  if (typeof title !== 'string' || title.trim().length < 2) {
    details.push('title is required (min 2 characters)')
  }
  if ((typeof course !== 'string' || !course.trim()) && !courseId) {
    details.push('course or courseId is required')
  }
  if (category && !MATERIAL_CATEGORIES.includes(category)) {
    details.push(`category must be one of: ${MATERIAL_CATEGORIES.join(', ')}`)
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    title: title.trim(),
    description: typeof description === 'string' ? description.trim() : '',
    courseId: typeof courseId === 'string' && courseId.trim() ? courseId.trim() : null,
    course: typeof course === 'string' ? course.trim() : '',
    category: category || 'Notes',
  }
  return next()
}

function parseHighlights(raw) {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean)
  }
  if (typeof raw !== 'string' || !raw.trim()) {
    return []
  }
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item).trim()).filter(Boolean)
    }
  } catch {
    // Fallback to newline/comma-separated text
  }
  return raw
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean)
}

function validateCreateCourseBody(req, res, next) {
  const { title, category, duration, level, mode, price, description, highlights, featured } =
    req.body || {}
  const details = []

  if (typeof title !== 'string' || title.trim().length < 2) {
    details.push('title is required (min 2 characters)')
  }
  if (typeof duration !== 'string' || !duration.trim()) {
    details.push('duration is required')
  }
  if (typeof price !== 'string' || !price.trim()) {
    details.push('price is required')
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    title: title.trim(),
    category: typeof category === 'string' && category.trim() ? category.trim() : 'Office & Basics',
    duration: duration.trim(),
    level: typeof level === 'string' && level.trim() ? level.trim() : 'Beginner',
    mode: typeof mode === 'string' && mode.trim() ? mode.trim() : 'Classroom / Online',
    price: price.trim(),
    description: typeof description === 'string' ? description.trim() : '',
    highlights: parseHighlights(highlights),
    featured: featured === undefined ? true : String(featured) !== 'false',
  }
  return next()
}

function extractYouTubeId(url) {
  if (typeof url !== 'string') return ''
  const trimmed = url.trim()
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  )
  return match ? match[1] : ''
}

function validateVideoUpload(req, res, next) {
  return validateVideoFields(req, res, next, true)
}

function validateVideoUpdate(req, res, next) {
  return validateVideoFields(req, res, next, false)
}

function validateVideoFields(req, res, next, requireSource) {
  const {
    title,
    description,
    section,
    category,
    course,
    isFeatured,
    sourceType,
    youtubeUrl,
    videoUrl,
    thumbnailUrl,
    cloudinaryPublicId,
    duration,
  } = req.body || {}
  const details = []
  const resolvedSource =
    sourceType === 'youtube' || (typeof youtubeUrl === 'string' && youtubeUrl.trim())
      ? 'youtube'
      : 'cloudinary'

  const youtubeId = resolvedSource === 'youtube' ? extractYouTubeId(youtubeUrl) : ''
  const videoFile = req.files?.video?.[0] || req.file || null
  const thumbnailFile = req.files?.thumbnail?.[0] || null
  const hasDirectVideoUrl = typeof videoUrl === 'string' && videoUrl.trim().startsWith('http')
  const hasDirectThumbUrl =
    typeof thumbnailUrl === 'string' && thumbnailUrl.trim().startsWith('http')

  if (resolvedSource === 'youtube') {
    if (!youtubeId) {
      details.push('A valid YouTube URL is required (youtube.com or youtu.be)')
    }
  } else if (requireSource) {
    if (!videoFile && !hasDirectVideoUrl) {
      details.push('video file is required')
    }
    if (!thumbnailFile && !hasDirectThumbUrl) {
      details.push('video thumbnail image is required to publish a video')
    }
  }

  if (typeof title !== 'string' || title.trim().length < 2) {
    details.push('title is required (min 2 characters)')
  }
  if (section && !VIDEO_SECTIONS.includes(section)) {
    details.push(`section must be one of: ${VIDEO_SECTIONS.join(', ')}`)
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    title: title.trim(),
    description: typeof description === 'string' ? description.trim() : '',
    section: section || 'Studio',
    category: typeof category === 'string' && category.trim() ? category.trim() : 'Creative Studio',
    course: typeof course === 'string' ? course.trim() : '',
    isFeatured: String(isFeatured) === 'true',
    sourceType: resolvedSource,
    youtubeUrl: resolvedSource === 'youtube' ? youtubeUrl.trim() : '',
    youtubeId,
    videoUrl: hasDirectVideoUrl ? videoUrl.trim() : '',
    thumbnailUrl: hasDirectThumbUrl ? thumbnailUrl.trim() : '',
    cloudinaryPublicId:
      typeof cloudinaryPublicId === 'string' ? cloudinaryPublicId.trim() : '',
    duration: typeof duration === 'string' ? duration.trim() : '',
  }
  return next()
}

function validateGalleryUpload(req, res, next) {
  return validateGalleryFields(req, res, next, true)
}

function validateGalleryUpdate(req, res, next) {
  return validateGalleryFields(req, res, next, false)
}

function validateGalleryFields(req, res, next, requireFile) {
  const { title, category, caption } = req.body || {}
  const details = []

  if (requireFile && !req.file) {
    details.push('image file is required')
  }
  if (typeof title !== 'string' || title.trim().length < 2) {
    details.push('title is required (min 2 characters)')
  }
  if (category && !GALLERY_CATEGORIES.includes(category)) {
    details.push(`category must be one of: ${GALLERY_CATEGORIES.join(', ')}`)
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    title: title.trim(),
    category: category || 'Computer Lab',
    caption: typeof caption === 'string' ? caption.trim() : '',
  }
  return next()
}

function validateUpdateStudentBody(req, res, next) {
  const { name, email, phone, parentName, parentPhone, course, batch, password } = req.body || {}
  const details = []

  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    details.push('name must be between 2 and 80 characters')
  }
  if (typeof course !== 'string' || !course.trim()) {
    details.push('course is required')
  }
  if (email !== undefined && email !== '') {
    if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      details.push('email must be a valid email address')
    }
  }
  if (password !== undefined && password !== '') {
    if (typeof password !== 'string' || password.length < 6 || password.length > 128) {
      details.push('password must be between 6 and 128 characters')
    }
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    name: name.trim(),
    email: email ? email.trim().toLowerCase() : undefined,
    phone: typeof phone === 'string' ? phone.trim() : '',
    parentName: typeof parentName === 'string' ? parentName.trim() : '',
    parentPhone: typeof parentPhone === 'string' ? parentPhone.trim() : '',
    course: course.trim(),
    batch: typeof batch === 'string' && batch.trim() ? batch.trim() : 'Regular',
    password: password || undefined,
  }
  return next()
}

function validateEnquiryBody(req, res, next) {
  const { name, phone, email, interest, message } = req.body || {}
  const details = []

  if (typeof name !== 'string' || name.trim().length < 2) {
    details.push('name is required (min 2 characters)')
  }
  if (typeof phone !== 'string' || phone.trim().length < 6) {
    details.push('phone is required')
  }
  if (email !== undefined && email !== '') {
    if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      details.push('email must be valid')
    }
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    name: name.trim(),
    phone: phone.trim(),
    email: typeof email === 'string' && email.trim() ? email.trim().toLowerCase() : '',
    interest: typeof interest === 'string' && interest.trim() ? interest.trim() : 'General Enquiry',
    message: typeof message === 'string' ? message.trim() : '',
  }
  return next()
}

function validateCertificateUpload(req, res, next) {
  return validateCertificateFields(req, res, next, true)
}

function validateCertificateUpdate(req, res, next) {
  return validateCertificateFields(req, res, next, false)
}

function validateCertificateFields(req, res, next, requireFile) {
  const { certificateNo, studentId, studentName, course, grade, issueDate, remarks } =
    req.body || {}
  const details = []

  if (requireFile && !req.file) {
    details.push('certificate file (PDF or image) is required')
  }
  if (typeof studentId !== 'string' || !studentId.trim()) {
    details.push('studentId is required')
  }
  if (typeof studentName !== 'string' || studentName.trim().length < 2) {
    details.push('studentName is required (min 2 characters)')
  }
  if (typeof course !== 'string' || !course.trim()) {
    details.push('course is required')
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    certificateNo:
      typeof certificateNo === 'string' && certificateNo.trim()
        ? certificateNo.trim().toUpperCase()
        : undefined,
    studentId: studentId.trim().toUpperCase(),
    studentName: studentName.trim(),
    course: course.trim(),
    grade: typeof grade === 'string' && grade.trim() ? grade.trim() : 'Completed',
    issueDate:
      typeof issueDate === 'string' && issueDate.trim()
        ? issueDate.trim()
        : new Date().toISOString().slice(0, 10),
    remarks: typeof remarks === 'string' ? remarks.trim() : '',
  }
  return next()
}

module.exports = {
  validateLoginBody,
  validateStudentLoginBody,
  validateReplaceCredentialsBody,
  validateCreateStudentBody,
  validateUpdateStudentBody,
  validateMaterialUpload,
  validateMaterialUpdate,
  validateVideoUpload,
  validateVideoUpdate,
  validateCreateCourseBody,
  validateGalleryUpload,
  validateGalleryUpdate,
  validateEnquiryBody,
  validateCertificateUpload,
  validateCertificateUpdate,
}
