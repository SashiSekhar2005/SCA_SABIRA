const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const { loadConfig } = require('./config/env')
const { createCloudinaryService } = require('./config/cloudinary')
const { createMailerService } = require('./config/mailer')
const { createMongoAdminStore } = require('./models/Admin')
const { createMongoStudentStore } = require('./models/Student')
const { createMongoCourseStore } = require('./models/Course')
const { createMongoStudyMaterialStore } = require('./models/StudyMaterial')
const { createMongoVideoStore } = require('./models/Video')
const { createMongoGalleryStore } = require('./models/Gallery')
const { createMongoCertificateStore } = require('./models/Certificate')
const { createMongoNotificationStore } = require('./models/Notification')
const { createMongoRegistrationStore } = require('./models/Registration')
const { createMongoSiteSettingsStore } = require('./models/SiteSettings')
const { createAuthMiddleware } = require('./middleware/authMiddleware')
const { createAuthController } = require('./controllers/authController')
const { createStudentController } = require('./controllers/studentController')
const { createCourseController } = require('./controllers/courseController')
const { createMaterialController } = require('./controllers/materialController')
const { createVideoController } = require('./controllers/videoController')
const { createGalleryController } = require('./controllers/galleryController')
const { createCertificateController } = require('./controllers/certificateController')
const { createNotificationController } = require('./controllers/notificationController')
const { createRegistrationController } = require('./controllers/registrationController')
const { createSettingsController } = require('./controllers/settingsController')
const { createDashboardController } = require('./controllers/dashboardController')
const { createEnquiryController } = require('./controllers/enquiryController')
const { createAuthRouter } = require('./routes/authRoutes')
const { createStudentRouter } = require('./routes/studentRoutes')
const { createCourseRouter } = require('./routes/courseRoutes')
const { createMaterialRouter } = require('./routes/materialRoutes')
const { createVideoRouter } = require('./routes/videoRoutes')
const { createGalleryRouter } = require('./routes/galleryRoutes')
const { createCertificateRouter } = require('./routes/certificateRoutes')
const { createNotificationRouter } = require('./routes/notificationRoutes')
const { createRegistrationRouter } = require('./routes/registrationRoutes')
const { createSettingsRouter } = require('./routes/settingsRoutes')
const { createDashboardRouter } = require('./routes/dashboardRoutes')
const { createEnquiryRouter } = require('./routes/enquiryRoutes')
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler')

function createApp(overrides = {}) {
  const config = loadConfig(overrides)
  const cloudinaryService =
    overrides.cloudinaryService || createCloudinaryService(config.cloudinary)
  const mailerService =
    overrides.mailerService || createMailerService(config.smtp)

  const adminModel = overrides.adminModel || createMongoAdminStore(config)
  const studentModel = overrides.studentModel || createMongoStudentStore()
  const courseModel = overrides.courseModel || createMongoCourseStore()
  const materialModel = overrides.materialModel || createMongoStudyMaterialStore()
  const videoModel = overrides.videoModel || createMongoVideoStore()
  const galleryModel = overrides.galleryModel || createMongoGalleryStore()
  const certificateModel = overrides.certificateModel || createMongoCertificateStore()
  const notificationModel = overrides.notificationModel || createMongoNotificationStore()
  const registrationModel = overrides.registrationModel || createMongoRegistrationStore()
  const settingsModel = overrides.settingsModel || createMongoSiteSettingsStore()

  const authMiddleware = createAuthMiddleware({
    adminModel,
    studentModel,
    jwtSecret: config.jwtSecret,
  })

  const authController = createAuthController({
    adminModel,
    studentModel,
    jwtSecret: config.jwtSecret,
    jwtExpiresIn: config.jwtExpiresIn,
  })
  const studentController = createStudentController({
    studentModel,
    mailerService,
    cloudinaryService,
  })
  const courseController = createCourseController({
    courseModel,
    materialModel,
    cloudinaryService,
  })
  const materialController = createMaterialController({
    materialModel,
    courseModel,
    cloudinaryService,
  })
  const videoController = createVideoController({
    videoModel,
    cloudinaryService,
  })
  const galleryController = createGalleryController({
    galleryModel,
    cloudinaryService,
  })
  const certificateController = createCertificateController({
    certificateModel,
    cloudinaryService,
  })
  const notificationController = createNotificationController({
    notificationModel,
    cloudinaryService,
  })
  const registrationController = createRegistrationController({
    registrationModel,
    cloudinaryService,
    mailerService,
  })
  const settingsController = createSettingsController({
    settingsModel,
    cloudinaryService,
  })
  const dashboardController = createDashboardController({
    courseModel,
    studentModel,
    materialModel,
    videoModel,
    galleryModel,
    certificateModel,
  })
  const enquiryController = createEnquiryController({
    mailerService,
    officialEmail: config.adminEmail || config.smtp.user,
  })

  const app = express()
  const allowedOrigins = new Set(
    [
      'https://sca-website-omega.vercel.app',
      'https://scawebsite-lilac.vercel.app',
      'http://localhost:5173',
      ...(config.frontendOrigins || [config.frontendOrigin]),
    ]
      .filter(Boolean)
      .map((o) => String(o).trim().replace(/\/+$/, ''))
  )
  const vercelPreviewPattern = /^https:\/\/sca[-a-z0-9]*\.vercel\.app$/i

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true)
        const normalized = origin.replace(/\/+$/, '')
        if (
          allowedOrigins.has(normalized) ||
          allowedOrigins.has('*') ||
          vercelPreviewPattern.test(normalized)
        ) {
          return callback(null, true)
        }
        const err = new Error(`CORS blocked for origin: ${origin}`)
        err.statusCode = 403
        return callback(err)
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  )
  app.use(express.json({ limit: '10kb' }))

  app.get('/api/health', (_req, res) => {
    const dbReady = mongoose.connection.readyState === 1
    return res.status(200).json({
      status: 'ok',
      database: config.dbName,
      dbConnected: dbReady,
      cloudinaryConfigured: cloudinaryService.isConfigured(),
      smtpConfigured: mailerService.isConfigured(),
    })
  })

  const authRouter = createAuthRouter({ authController, authMiddleware })
  const studentRouter = createStudentRouter({ studentController, authMiddleware })
  const courseRouter = createCourseRouter({ courseController, authMiddleware })
  const materialRouter = createMaterialRouter({ materialController, authMiddleware })
  const videoRouter = createVideoRouter({ videoController, authMiddleware })
  const galleryRouter = createGalleryRouter({ galleryController, authMiddleware })
  const certificateRouter = createCertificateRouter({ certificateController, authMiddleware })
  const notificationRouter = createNotificationRouter({ notificationController, authMiddleware })
  const registrationRouter = createRegistrationRouter({ registrationController, authMiddleware })
  const settingsRouter = createSettingsRouter({ settingsController, authMiddleware })
  const dashboardRouter = createDashboardRouter({ dashboardController, authMiddleware })
  const enquiryRouter = createEnquiryRouter({ enquiryController })

  app.use('/api/v1/auth', authRouter)
  app.use('/api/v1/students', studentRouter)
  app.use('/api/v1/courses', courseRouter)
  app.use('/api/v1/materials', materialRouter)
  app.use('/api/v1/videos', videoRouter)
  app.use('/api/v1/gallery', galleryRouter)
  app.use('/api/v1/certificates', certificateRouter)
  app.use('/api/v1/notifications', notificationRouter)
  app.use('/api/v1/registrations', registrationRouter)
  app.use('/api/v1/settings', settingsRouter)
  app.use('/api/v1/admin', dashboardRouter)
  app.use('/api/v1/enquiries', enquiryRouter)

  // Compatibility aliases
  app.use('/auth', authRouter)
  app.use('/students', studentRouter)
  app.use('/courses', courseRouter)
  app.use('/materials', materialRouter)
  app.use('/videos', videoRouter)
  app.use('/gallery', galleryRouter)
  app.use('/certificates', certificateRouter)
  app.use('/notifications', notificationRouter)
  app.use('/registrations', registrationRouter)
  app.use('/settings', settingsRouter)
  app.use('/admin', dashboardRouter)
  app.use('/enquiries', enquiryRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return {
    app,
    config,
    adminModel,
    studentModel,
    courseModel,
    materialModel,
    videoModel,
    galleryModel,
    certificateModel,
    notificationModel,
    registrationModel,
    settingsModel,
    cloudinaryService,
    mailerService,
  }
}

module.exports = { createApp }
