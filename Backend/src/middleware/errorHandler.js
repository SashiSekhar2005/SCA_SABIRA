function notFoundHandler(req, res) {
  return res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  })
}

function errorHandler(err, _req, res, _next) {
  if (err?.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return res.status(400).json({ error: 'Malformed JSON request body' })
  }

  if (err?.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid resource ID format' })
  }

  const statusCode = Number.isInteger(err?.statusCode) ? err.statusCode : 500
  const message = statusCode >= 500 ? 'Internal server error' : err.message
  return res.status(statusCode).json({ error: message })
}

module.exports = {
  notFoundHandler,
  errorHandler,
}
