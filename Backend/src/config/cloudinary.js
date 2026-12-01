const { v2: cloudinary } = require('cloudinary')

function isConfigured(cfg) {
  return Boolean(
    cfg?.cloudName &&
      cfg?.apiKey &&
      cfg?.apiSecret &&
      cfg.cloudName !== 'your_cloud_name' &&
      cfg.apiKey !== 'your_api_key' &&
      cfg.apiSecret !== 'your_api_secret'
  )
}

function createCloudinaryService(cloudinaryConfig) {
  const configured = isConfigured(cloudinaryConfig)

  if (configured) {
    cloudinary.config({
      cloud_name: cloudinaryConfig.cloudName,
      api_key: cloudinaryConfig.apiKey,
      api_secret: cloudinaryConfig.apiSecret,
      secure: true,
    })
  }

  function ensureConfigured() {
    if (!configured) {
      const err = new Error(
        'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Backend/.env'
      )
      err.statusCode = 503
      throw err
    }
  }

  function uploadBuffer(buffer, { folder, resourceType = 'auto', filename }) {
    ensureConfigured()

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resourceType,
          use_filename: Boolean(filename),
          unique_filename: true,
        },
        (error, result) => {
          if (error) {
            return reject(error)
          }
          return resolve({
            url: result.secure_url,
            publicId: result.public_id,
            resourceType: result.resource_type,
            format: result.format,
            bytes: result.bytes,
            duration: result.duration,
          })
        }
      )

      uploadStream.end(buffer)
    })
  }

  async function deleteAsset(publicId, resourceType = 'image') {
    if (!publicId || !configured) return null
    return cloudinary.uploader.destroy(publicId, { resource_type: resourceType })
  }

  function getUploadSignature({ folder = 'sca/videos' } = {}) {
    ensureConfigured()
    const timestamp = Math.round(Date.now() / 1000)
    const paramsToSign = { timestamp, folder }
    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      cloudinaryConfig.apiSecret
    )
    return {
      signature,
      timestamp,
      folder,
      cloudName: cloudinaryConfig.cloudName,
      apiKey: cloudinaryConfig.apiKey,
    }
  }

  return {
    isConfigured: () => configured,
    uploadBuffer,
    deleteAsset,
    getUploadSignature,
  }
}

module.exports = { createCloudinaryService }
