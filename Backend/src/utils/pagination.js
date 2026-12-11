function paginateArray(items = [], query = {}) {
  const list = Array.isArray(items) ? items : []
  const total = list.length
  const hasExplicitPagination =
    query?.page !== undefined || query?.limit !== undefined

  if (!hasExplicitPagination) {
    return {
      items: list,
      pagination: {
        total,
        page: 1,
        limit: total > 0 ? total : 20,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false,
      },
    }
  }

  const parsedPage = Number.parseInt(query.page, 10)
  const parsedLimit = Number.parseInt(query.limit, 10)
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1
  const limit =
    Number.isFinite(parsedLimit) && parsedLimit > 0
      ? Math.min(100, parsedLimit)
      : 10
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const safePage = Math.min(page, totalPages)
  const offset = (safePage - 1) * limit
  const sliced = list.slice(offset, offset + limit)

  return {
    items: sliced,
    pagination: {
      total,
      page: safePage,
      limit,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  }
}

module.exports = { paginateArray }
