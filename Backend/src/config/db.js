const mongoose = require('mongoose')

async function connectDB(mongodbUri, dbName = 'SCA') {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }
  await mongoose.connect(mongodbUri, { dbName })
  return mongoose.connection
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect()
  }
}

module.exports = {
  connectDB,
  disconnectDB,
}
