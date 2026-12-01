function submitEnquiry({ mailerService, officialEmail }) {
  return async (req, res, next) => {
    try {
      const payload = req.validatedBody
      let emailNotification = { sent: false, reason: 'Mailer unavailable' }

      if (mailerService) {
        try {
          emailNotification = await mailerService.sendEnquiryEmail({
            ...payload,
            officialEmail,
          })
        } catch (err) {
          console.error('[Mailer] Enquiry email failed:', err.message)
          emailNotification = { sent: false, reason: err.message }
        }
      }

      return res.status(200).json({
        message: 'Enquiry submitted successfully',
        emailNotification,
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createEnquiryController(deps) {
  return {
    submitEnquiry: submitEnquiry(deps),
  }
}

module.exports = {
  submitEnquiry,
  createEnquiryController,
}
