const mongoose = require('mongoose')

const siteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'default',
    },
    upiId: {
      type: String,
      trim: true,
      default: '',
    },
    paymentNote: {
      type: String,
      trim: true,
      default: 'Scan the QR code or pay to the UPI ID and enter your Transaction / UTR ID.',
    },
    paymentScannerUrl: { type: String, default: '' },
    paymentScannerPublicId: { type: String, default: '' },
    digitalSignatureUrl: { type: String, default: '' },
    digitalSignaturePublicId: { type: String, default: '' },
    stampUrl: { type: String, default: '' },
    stampPublicId: { type: String, default: '' },
  },
  {
    timestamps: true,
    collection: 'site_settings',
  }
)

const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema)

function sanitizeSettings(doc) {
  if (!doc) {
    return {
      upiId: '',
      paymentNote: 'Scan the QR code or pay to the UPI ID and enter your Transaction / UTR ID.',
      paymentScannerUrl: '',
      paymentScannerPublicId: '',
      digitalSignatureUrl: '',
      digitalSignaturePublicId: '',
      stampUrl: '',
      stampPublicId: '',
    }
  }
  return {
    id: String(doc._id),
    upiId: doc.upiId || '',
    paymentNote:
      doc.paymentNote ||
      'Scan the QR code or pay to the UPI ID and enter your Transaction / UTR ID.',
    paymentScannerUrl: doc.paymentScannerUrl || '',
    paymentScannerPublicId: doc.paymentScannerPublicId || '',
    digitalSignatureUrl: doc.digitalSignatureUrl || '',
    digitalSignaturePublicId: doc.digitalSignaturePublicId || '',
    stampUrl: doc.stampUrl || '',
    stampPublicId: doc.stampPublicId || '',
    updatedAt: doc.updatedAt,
  }
}

function createMongoSiteSettingsStore() {
  return {
    async getSettings() {
      const doc = await SiteSettings.findOne({ key: 'default' })
      return sanitizeSettings(doc)
    },

    async updateSettings(updates) {
      const doc = await SiteSettings.findOneAndUpdate(
        { key: 'default' },
        { $set: updates, $setOnInsert: { key: 'default' } },
        { new: true, upsert: true, runValidators: true }
      )
      return sanitizeSettings(doc)
    },
  }
}

module.exports = {
  SiteSettings,
  createMongoSiteSettingsStore,
}
