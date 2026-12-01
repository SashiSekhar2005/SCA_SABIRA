const express = require('express')

function createDashboardRouter({ dashboardController, authMiddleware }) {
  const router = express.Router()
  const { getAdminDashboard } = dashboardController
  const { authenticate, requireAdmin } = authMiddleware

  router.get('/dashboard', authenticate, requireAdmin, getAdminDashboard)

  return router
}

module.exports = { createDashboardRouter }
