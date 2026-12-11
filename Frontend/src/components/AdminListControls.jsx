import { useEffect, useMemo, useState } from 'react'

export function usePaginatedView(items = [], defaultView = 'grid', defaultSize = 5) {
  const [viewMode, setViewMode] = useState(defaultView)
  const [pageSize, setPageSizeState] = useState(defaultSize)
  const [page, setPage] = useState(1)

  const totalItems = Array.isArray(items) ? items.length : 0
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  const setPageSize = (nextSize) => {
    setPageSizeState(Number(nextSize) || 5)
    setPage(1)
  }

  const pagedItems = useMemo(() => {
    const safeList = Array.isArray(items) ? items : []
    const start = (page - 1) * pageSize
    return safeList.slice(start, start + pageSize)
  }, [items, page, pageSize])

  return {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    totalPages,
    pagedItems,
  }
}

export function ViewToggleButtons({ viewMode, setViewMode }) {
  return (
    <div className="admin-view-toggle" role="group" aria-label="Layout view">
      <button
        type="button"
        className={`admin-view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
        onClick={() => setViewMode('grid')}
        title="Grid View"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
        <span>Grid</span>
      </button>
      <button
        type="button"
        className={`admin-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
        onClick={() => setViewMode('list')}
        title="Horizontal List View"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <line x1="8" y1="6" x2="21" y2="6" />
          <line x1="8" y1="12" x2="21" y2="12" />
          <line x1="8" y1="18" x2="21" y2="18" />
          <circle cx="4" cy="6" r="1" fill="currentColor" />
          <circle cx="4" cy="12" r="1" fill="currentColor" />
          <circle cx="4" cy="18" r="1" fill="currentColor" />
        </svg>
        <span>Horizontal</span>
      </button>
    </div>
  )
}

export function PaginationBar({ totalItems, page, pageSize, setPage, setPageSize }) {
  if (!totalItems) return null
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const start = (page - 1) * pageSize + 1
  const end = Math.min(totalItems, page * pageSize)

  return (
    <div className="admin-pagination-bar">
      <div className="admin-pagination-left">
        <label className="admin-pagesize-label">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <span>entries</span>
        </label>
        <span className="admin-pagination-summary">
          Showing {start}–{end} of {totalItems}
        </span>
      </div>

      <div className="admin-pagination-pages">
        <button
          type="button"
          className="admin-page-btn"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            className={`admin-page-btn ${p === page ? 'is-active' : ''}`}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          className="admin-page-btn"
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}
