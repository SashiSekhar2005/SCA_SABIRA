const express = require('express')
const { validateEnquiryBody } = require('../middleware/validate')

function createEnquiryRouter({ enquiryController }) {
  const router = express.Router()
  router.post('/', validateEnquiryBody, enquiryController.submitEnquiry)
  return router
}

module.exports = { createEnquiryRouter }
