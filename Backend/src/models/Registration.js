const mongoose = require('mongoose')

const REGISTRATION_TITLES = ['Mr', 'Mrs', 'Miss']
const REGISTRATION_GENDERS = ['Male', 'Female', 'Other']
const REGISTRATION_COURSES = [
  'OSCIT - 3 Months',
  'OSCIT A - 6 Months',
  'OSCIT A+ - 1 Year',
  'DCA - 3 Months',
  'PGDCA - 1 Year',
  'CCC - 3 Months',
  'O LEVEL - 1 Year',
  'SUMMER COURSE',
]
const PAYMENT_METHODS = ['Pay at Academy / Cash', 'UPI / QR Code', 'Bank Transfer / Online']
const PAYMENT_STATUSES = ['Pending', 'Paid', 'Partial']
const REGISTRATION_STATUSES = ['Pending', 'Verified', 'Approved', 'Rejected']

const registrationSchema = new mongoose.Schema(
  {
    registrationNo: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    title: { type: String, enum: REGISTRATION_TITLES, required: true },
    firstName: { type: String, required: true, trim: true },
    middleName: { type: String, trim: true, default: '' },
    lastName: { type: String, required: true, trim: true },
    aadhaarName: { type: String, required: true, trim: true },
    dob: { type: String, required: true, trim: true },
    fatherName: { type: String, required: true, trim: true },
    motherName: { type: String, required: true, trim: true },
    gender: { type: String, enum: REGISTRATION_GENDERS, required: true },

    // Address
    at: { type: String, required: true, trim: true },
    po: { type: String, required: true, trim: true },
    ps: { type: String, required: true, trim: true },
    dist: { type: String, required: true, trim: true },
    pin: { type: String, required: true, trim: true },

    // Contact & Course
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    course: { type: String, required: true, trim: true },

    // Uploaded Documents (Cloudinary)
    photoUrl: { type: String, default: '' },
    photoPublicId: { type: String, default: '' },
    signatureUrl: { type: String, default: '' },
    signaturePublicId: { type: String, default: '' },
    aadhaarUrl: { type: String, default: '' },
    aadhaarPublicId: { type: String, default: '' },

    // Payment
    paymentMethod: { type: String, enum: PAYMENT_METHODS, default: 'Pay at Academy / Cash' },
    paymentAmount: { type: Number, default: 0, min: 0 },
    transactionId: { type: String, trim: true, default: '' },
    paymentStatus: { type: String, enum: PAYMENT_STATUSES, default: 'Pending' },
    paymentReceiptNo: { type: String, trim: true, default: '' },
    paymentDate: { type: Date, default: null },

    // Status & Student Output (Era, Admit Card, Certificate)
    status: { type: String, enum: REGISTRATION_STATUSES, default: 'Pending' },
    eraUserId: { type: String, trim: true, default: '' },
    eraPassword: { type: String, trim: true, default: '' },
    admitCardReady: { type: Boolean, default: false },
    rollNumber: { type: String, trim: true, default: '' },
    examDate: { type: String, trim: true, default: '' },
    examCenter: { type: String, trim: true, default: 'Smart Computer Academy, Sabira' },
    certificateReady: { type: Boolean, default: false },
    certificateNo: { type: String, trim: true, default: '' },
    certificateUrl: { type: String, default: '' },
    certificatePublicId: { type: String, default: '' },
    remarks: { type: String, trim: true, default: '' },
  },
  {
    timestamps: true,
    collection: 'registrations',
  }
)

const Registration =
  mongoose.models.Registration || mongoose.model('Registration', registrationSchema)

function sanitizeRegistration(doc) {
  const fullName = [doc.title, doc.firstName, doc.middleName, doc.lastName]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()

  return {
    id: String(doc._id),
    registrationNo: doc.registrationNo,
    fullName,
    title: doc.title,
    firstName: doc.firstName,
    middleName: doc.middleName || '',
    lastName: doc.lastName,
    aadhaarName: doc.aadhaarName,
    dob: doc.dob,
    fatherName: doc.fatherName,
    motherName: doc.motherName,
    gender: doc.gender,
    at: doc.at,
    po: doc.po,
    ps: doc.ps,
    dist: doc.dist,
    pin: doc.pin,
    mobile: doc.mobile,
    email: doc.email,
    course: doc.course,
    photoUrl: doc.photoUrl || '',
    photoPublicId: doc.photoPublicId || '',
    signatureUrl: doc.signatureUrl || '',
    signaturePublicId: doc.signaturePublicId || '',
    aadhaarUrl: doc.aadhaarUrl || '',
    aadhaarPublicId: doc.aadhaarPublicId || '',
    paymentMethod: doc.paymentMethod || 'Pay at Academy / Cash',
    paymentAmount: Number(doc.paymentAmount || 0),
    transactionId: doc.transactionId || '',
    paymentStatus: doc.paymentStatus || 'Pending',
    paymentReceiptNo: doc.paymentReceiptNo || '',
    paymentDate: doc.paymentDate ? new Date(doc.paymentDate).toISOString() : null,
    status: doc.status || 'Pending',
    eraUserId: doc.eraUserId || '',
    eraPassword: doc.eraPassword || '',
    admitCardReady: Boolean(doc.admitCardReady),
    rollNumber: doc.rollNumber || '',
    examDate: doc.examDate || '',
    examCenter: doc.examCenter || 'Smart Computer Academy, Sabira',
    certificateReady: Boolean(doc.certificateReady),
    certificateNo: doc.certificateNo || '',
    certificateUrl: doc.certificateUrl || '',
    certificatePublicId: doc.certificatePublicId || '',
    remarks: doc.remarks || '',
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

function createMongoRegistrationStore() {
  async function generateNextRegistrationNo() {
    const year = new Date().getFullYear()
    const prefix = `REG-${year}-`
    const count = await Registration.countDocuments({
      registrationNo: { $regex: `^${prefix}` },
    })
    let seq = count + 1
    let candidate = `${prefix}${String(seq).padStart(4, '0')}`
    while (await Registration.exists({ registrationNo: candidate })) {
      seq += 1
      candidate = `${prefix}${String(seq).padStart(4, '0')}`
    }
    return candidate
  }

  return {
    async createRegistration(data) {
      const registrationNo = data.registrationNo || (await generateNextRegistrationNo())
      const paymentReceiptNo =
        data.paymentReceiptNo || `RCPT-${registrationNo.replace('REG-', '')}`
      const created = await Registration.create({
        ...data,
        registrationNo,
        paymentReceiptNo,
      })
      return sanitizeRegistration(created)
    },

    async listRegistrations() {
      const list = await Registration.find({}).sort({ createdAt: -1 })
      return list.map(sanitizeRegistration)
    },

    async findById(id) {
      const doc = await Registration.findById(id)
      return doc ? sanitizeRegistration(doc) : null
    },

    async findByLookup({ registrationNo, dobOrMobile }) {
      const normalizedReg = String(registrationNo || '').trim().toUpperCase()
      const normalizedCheck = String(dobOrMobile || '').trim()
      if (!normalizedReg || !normalizedCheck) return null

      const doc = await Registration.findOne({
        registrationNo: normalizedReg,
        $or: [{ dob: normalizedCheck }, { mobile: normalizedCheck }],
      })
      return doc ? sanitizeRegistration(doc) : null
    },

    async updateRegistration(id, data) {
      const doc = await Registration.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
      return doc ? sanitizeRegistration(doc) : null
    },

    async deleteRegistration(id) {
      const doc = await Registration.findByIdAndDelete(id)
      return doc ? sanitizeRegistration(doc) : null
    },
  }
}

module.exports = {
  Registration,
  REGISTRATION_TITLES,
  REGISTRATION_GENDERS,
  REGISTRATION_COURSES,
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
  REGISTRATION_STATUSES,
  createMongoRegistrationStore,
}
