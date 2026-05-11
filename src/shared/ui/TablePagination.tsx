const PAGE_SIZE_OPTIONS = [10, 25, 50] as const

interface TablePaginationProps {
  page: number
  totalPages: number
  totalItems: number
  pageSize: number
  loading: boolean
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export const TablePagination = ({
  page,
  totalPages,
  totalItems,
  pageSize,
  loading,
  onPageChange,
  onPageSizeChange,
}: TablePaginationProps) => {
  const from = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, totalItems)

  const disabled = loading

  return (
    <div className="table-pagination" aria-live="polite">
      <p className="table-pagination-range">
        {totalItems === 0 ? (
          <>No records</>
        ) : (
          <>
            Showing <strong>{from}</strong>–<strong>{to}</strong> of <strong>{totalItems}</strong>
          </>
        )}
      </p>

      <div className="table-pagination-controls">
        <label className="table-pagination-page-size">
          <span className="table-pagination-label">Rows per page</span>
          <select
            value={pageSize}
            disabled={disabled}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
          >
            {PAGE_SIZE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <span className="table-pagination-page-indicator">
          Page {page} / {totalPages}
        </span>

        <div className="table-pagination-buttons">
          <button
            type="button"
            className="table-pagination-btn"
            disabled={disabled || page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
          >
            Previous
          </button>
          <button
            type="button"
            className="table-pagination-btn"
            disabled={disabled || page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
