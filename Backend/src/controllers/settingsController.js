function getSettings({ settingsModel }) {
  return async (_req, res, next) => {
    try {
      const settings = await settingsModel.getSettings()
      return res.status(200).json({ settings })
    } catch (error) {
      return next(error)
    }
  }
}

function updateSettings({ settingsModel, cloudinaryService }) {
  return async (req, res, next) => {
    try {
      const existing = await settingsModel.getSettings()
      const body = req.body || {}
      const files = req.files || {}
      const updates = {}

      if (body.upiId !== undefined) updates.upiId = String(body.upiId).trim()
      if (body.paymentNote !== undefined) updates.paymentNote = String(body.paymentNote).trim()

      const imageFields = [
        { field: 'paymentScanner', urlKey: 'paymentScannerUrl', idKey: 'paymentScannerPublicId', removeKey: 'removeScanner' },
        { field: 'digitalSignature', urlKey: 'digitalSignatureUrl', idKey: 'digitalSignaturePublicId', removeKey: 'removeSignature' },
        { field: 'stamp', urlKey: 'stampUrl', idKey: 'stampPublicId', removeKey: 'removeStamp' },
      ]

      for (const item of imageFields) {
        if (files[item.field]?.[0]) {
          const file = files[item.field][0]
          const up = await cloudinaryService.uploadBuffer(file.buffer, {
            folder: 'sca/settings',
            resourceType: 'image',
            filename: file.originalname,
          })
          if (existing?.[item.idKey]) {
            await cloudinaryService.deleteAsset(existing[item.idKey], 'image').catch(() => {})
          }
          updates[item.urlKey] = up.url
          updates[item.idKey] = up.publicId
        } else if (String(body[item.removeKey]) === 'true') {
          if (existing?.[item.idKey]) {
            await cloudinaryService.deleteAsset(existing[item.idKey], 'image').catch(() => {})
          }
          updates[item.urlKey] = ''
          updates[item.idKey] = ''
        }
      }

      const settings = await settingsModel.updateSettings(updates)
      return res.status(200).json({
        message: 'Payment & official settings saved successfully',
        settings,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createSettingsController(deps) {
  return {
    getSettings: getSettings(deps),
    updateSettings: updateSettings(deps),
  }
}

module.exports = {
  getSettings,
  updateSettings,
  createSettingsController,
}
