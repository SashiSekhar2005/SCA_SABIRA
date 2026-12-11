const { EMAIL_REGEX } = require('../config/env')

const MATERIAL_CATEGORIES = ['Notes', 'Assignment', 'Lab Guide', 'Syllabus']
const VIDEO_SECTIONS = ['Studio', 'Academy']
const GALLERY_CATEGORIES = ['Computer Lab', 'Creative Studio', 'Events']
const NOTIFICATION_SECTIONS = ['Batch', 'Course', 'General']
const REGISTRATION_TITLES = ['Mr', 'Mrs', 'Miss']
const REGISTRATION_GENDERS = ['Male', 'Female', 'Other']
const PAYMENT_METHODS = ['Pay at Academy / Cash', 'UPI / QR Code', 'Bank Transfer / Online']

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

function extractExtendedStudentFields(body = {}) {
  const str = (v) => (typeof v === 'string' ? v.trim() : undefined)
  const bool = (v) =>
    v === undefined ? undefined : String(v) === 'true' || v === true
  const num = (v) =>
    v === undefined || v === '' ? undefined : Math.max(0, Number(v) || 0)

  const fields = {
    title: str(body.title),
    firstName: str(body.firstName),
    middleName: str(body.middleName),
    lastName: str(body.lastName),
    aadhaarName: str(body.aadhaarName),
    dob: str(body.dob),
    fatherName: str(body.fatherName),
    motherName: str(body.motherName),
    gender: str(body.gender),
    at: str(body.at),
    po: str(body.po),
    ps: str(body.ps),
    dist: str(body.dist),
    pin: str(body.pin),
    paymentMethod: str(body.paymentMethod),
    paymentAmount: num(body.paymentAmount),
    transactionId: str(body.transactionId),
    paymentStatus: str(body.paymentStatus),
    paymentReceiptNo: str(body.paymentReceiptNo),
    eraUserId: str(body.eraUserId),
    eraPassword: str(body.eraPassword),
    admitCardReady: bool(body.admitCardReady),
    rollNumber: str(body.rollNumber),
    examDate: str(body.examDate),
    examCenter: str(body.examCenter),
    certificateReady: bool(body.certificateReady),
    certificateNo: str(body.certificateNo),
  }

  return Object.fromEntries(
    Object.entries(fields).filter(([, value]) => value !== undefined)
  )
}

function validateCreateStudentBody(req, res, next) {
  const { studentId, name, email, phone, parentName, parentPhone, course, batch, password, title, firstName, middleName, lastName, fatherName } = req.body || {}
  const details = []

  const computedName = [title, firstName, middleName, lastName]
    .filter((v) => typeof v === 'string' && v.trim())
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
  const resolvedName = typeof name === 'string' && name.trim() ? name.trim() : computedName

  if (resolvedName.length < 2 || resolvedName.length > 100) {
    details.push('name (or First + Last Name) must be between 2 and 100 characters')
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

  const resolvedParentName =
    typeof parentName === 'string' && parentName.trim()
      ? parentName.trim()
      : typeof fatherName === 'string'
        ? fatherName.trim()
        : ''

  req.validatedBody = {
    ...extractExtendedStudentFields(req.body),
    studentId: studentId ? studentId.trim().toUpperCase() : undefined,
    name: resolvedName,
    email: email ? email.trim().toLowerCase() : undefined,
    phone: typeof phone === 'string' ? phone.trim() : '',
    parentName: resolvedParentName,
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
  const { name, email, phone, parentName, parentPhone, course, batch, password, title, firstName, middleName, lastName, fatherName } = req.body || {}
  const details = []

  const computedName = [title, firstName, middleName, lastName]
    .filter((v) => typeof v === 'string' && v.trim())
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
  const resolvedName = typeof name === 'string' && name.trim() ? name.trim() : computedName

  if (resolvedName.length < 2 || resolvedName.length > 100) {
    details.push('name (or First + Last Name) must be between 2 and 100 characters')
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

  const resolvedParentName =
    typeof parentName === 'string' && parentName.trim()
      ? parentName.trim()
      : typeof fatherName === 'string'
        ? fatherName.trim()
        : ''

  req.validatedBody = {
    ...extractExtendedStudentFields(req.body),
    name: resolvedName,
    email: email ? email.trim().toLowerCase() : undefined,
    phone: typeof phone === 'string' ? phone.trim() : '',
    parentName: resolvedParentName,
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

function validateNotificationCreate(req, res, next) {
  return validateNotificationFields(req, res, next, false)
}

function validateNotificationUpdate(req, res, next) {
  return validateNotificationFields(req, res, next, true)
}

function validateNotificationFields(req, res, next, isUpdate) {
  const {
    title,
    sectionType,
    courseOrBatch,
    details: bodyDetails,
    isActive,
    startAt,
    endAt,
    displayDurationSeconds,
    delaySeconds,
    ctaText,
    ctaLink,
    removeImage,
  } = req.body || {}

  const details = []

  if (typeof title !== 'string' || title.trim().length < 2 || title.trim().length > 140) {
    details.push('title is required (2-140 characters)')
  }

  if (sectionType && !NOTIFICATION_SECTIONS.includes(sectionType)) {
    details.push(`sectionType must be one of: ${NOTIFICATION_SECTIONS.join(', ')}`)
  }

  let parsedStartAt = null
  if (startAt !== undefined && startAt !== null && String(startAt).trim() !== '') {
    const d = new Date(startAt)
    if (Number.isNaN(d.getTime())) {
      details.push('startAt must be a valid date/time')
    } else {
      parsedStartAt = d
    }
  }

  let parsedEndAt = null
  if (endAt !== undefined && endAt !== null && String(endAt).trim() !== '') {
    const d = new Date(endAt)
    if (Number.isNaN(d.getTime())) {
      details.push('endAt must be a valid date/time')
    } else {
      parsedEndAt = d
    }
  }

  if (parsedStartAt && parsedEndAt && parsedEndAt <= parsedStartAt) {
    details.push('endAt must be after startAt')
  }

  const parsedDuration =
    displayDurationSeconds === undefined || displayDurationSeconds === ''
      ? 0
      : Number(displayDurationSeconds)
  if (Number.isNaN(parsedDuration) || parsedDuration < 0 || parsedDuration > 300) {
    details.push('displayDurationSeconds must be between 0 and 300')
  }

  const parsedDelay =
    delaySeconds === undefined || delaySeconds === '' ? 1 : Number(delaySeconds)
  if (Number.isNaN(parsedDelay) || parsedDelay < 0 || parsedDelay > 60) {
    details.push('delaySeconds must be between 0 and 60')
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    title: title.trim(),
    sectionType: sectionType || 'Batch',
    courseOrBatch: typeof courseOrBatch === 'string' ? courseOrBatch.trim() : '',
    details: typeof bodyDetails === 'string' ? bodyDetails.trim() : '',
    isActive: isActive === undefined ? true : String(isActive) === 'true' || isActive === true,
    startAt: parsedStartAt,
    endAt: parsedEndAt,
    displayDurationSeconds: Math.round(parsedDuration),
    delaySeconds: Math.round(parsedDelay),
    ctaText:
      typeof ctaText === 'string' && ctaText.trim() ? ctaText.trim() : 'Explore Courses',
    ctaLink: typeof ctaLink === 'string' && ctaLink.trim() ? ctaLink.trim() : '/academy',
  }

  if (isUpdate) {
    req.validatedBody.removeImage =
      String(removeImage) === 'true' || removeImage === true
  }

  return next()
}

function validateRegistrationCreate(req, res, next) {
  const {
    title,
    firstName,
    middleName,
    lastName,
    aadhaarName,
    dob,
    fatherName,
    motherName,
    gender,
    at,
    po,
    ps,
    dist,
    pin,
    mobile,
    email,
    course,
    paymentMethod,
    paymentAmount,
    transactionId,
  } = req.body || {}

  const details = []

  if (!REGISTRATION_TITLES.includes(title)) {
    details.push(`title must be one of: ${REGISTRATION_TITLES.join(', ')}`)
  }
  if (typeof firstName !== 'string' || firstName.trim().length < 1) {
    details.push('firstName is required')
  }
  if (typeof lastName !== 'string' || lastName.trim().length < 1) {
    details.push('lastName is required')
  }
  if (typeof aadhaarName !== 'string' || aadhaarName.trim().length < 2) {
    details.push('aadhaarName is required')
  }
  if (typeof dob !== 'string' || !dob.trim()) {
    details.push('dob is required')
  }
  if (typeof fatherName !== 'string' || fatherName.trim().length < 2) {
    details.push('fatherName is required')
  }
  if (typeof motherName !== 'string' || motherName.trim().length < 2) {
    details.push('motherName is required')
  }
  if (!REGISTRATION_GENDERS.includes(gender)) {
    details.push(`gender must be one of: ${REGISTRATION_GENDERS.join(', ')}`)
  }
  if (typeof at !== 'string' || !at.trim()) details.push('at is required')
  if (typeof po !== 'string' || !po.trim()) details.push('po is required')
  if (typeof ps !== 'string' || !ps.trim()) details.push('ps is required')
  if (typeof dist !== 'string' || !dist.trim()) details.push('dist is required')
  if (typeof pin !== 'string' || !/^\d{6}$/.test(pin.trim())) {
    details.push('pin must be a 6-digit pincode')
  }
  if (typeof mobile !== 'string' || !/^\d{10}$/.test(mobile.trim())) {
    details.push('mobile must be a 10-digit phone number')
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    details.push('email must be a valid email address')
  }
  if (typeof course !== 'string' || !course.trim()) {
    details.push('course is required')
  }
  if (paymentMethod && !PAYMENT_METHODS.includes(paymentMethod)) {
    details.push(`paymentMethod must be one of: ${PAYMENT_METHODS.join(', ')}`)
  }

  const parsedAmount =
    paymentAmount === undefined || paymentAmount === '' ? 0 : Number(paymentAmount)
  if (Number.isNaN(parsedAmount) || parsedAmount < 0) {
    details.push('paymentAmount must be a valid non-negative number')
  }

  if (details.length > 0) {
    return validationError(res, details)
  }

  req.validatedBody = {
    title,
    firstName: firstName.trim(),
    middleName: typeof middleName === 'string' ? middleName.trim() : '',
    lastName: lastName.trim(),
    aadhaarName: aadhaarName.trim(),
    dob: dob.trim(),
    fatherName: fatherName.trim(),
    motherName: motherName.trim(),
    gender,
    at: at.trim(),
    po: po.trim(),
    ps: ps.trim(),
    dist: dist.trim(),
    pin: pin.trim(),
    mobile: mobile.trim(),
    email: email.trim().toLowerCase(),
    course: course.trim(),
    paymentMethod: paymentMethod || 'Pay at Academy / Cash',
    paymentAmount: parsedAmount,
    transactionId: typeof transactionId === 'string' ? transactionId.trim() : '',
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
  validateNotificationCreate,
  validateNotificationUpdate,
  validateRegistrationCreate,
}
