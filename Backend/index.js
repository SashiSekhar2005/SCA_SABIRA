const { createApp } = require('./src/app')
const { connectDB } = require('./src/config/db')

async function startServer() {
  require('dotenv').config()

  const { app, config, adminModel, mailerService } = createApp()
  await connectDB(config.mongodbUri, config.dbName)
  console.log(`Connected to MongoDB database: ${config.dbName}`)

  await adminModel.seedIfNeeded()
  console.log('System-seeded admin verified in MongoDB')

  if (mailerService) {
    const smtpStatus = await mailerService.verifyConnection()
    console.log(
      smtpStatus.ok
        ? `SMTP mailer ready (${config.smtp.user})`
        : `SMTP mailer inactive: ${smtpStatus.reason}`
    )
  }

  return new Promise((resolve) => {
    const server = app.listen(config.port, () => {
      console.log(`Backend listening on port ${config.port}`)
      resolve(server)
    })
  })
}

module.exports = { createApp, startServer }

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to start backend:', error.message)
    process.exitCode = 1
  })
}
