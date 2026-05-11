import type { UserListItem } from '../model/types'

interface UsersTableProps {
  users: UserListItem[]
  loading: boolean
  error: string | null
  onRetry?: () => void
}

const SKELETON_ROWS = 6

const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

const toDisplayLabel = (value: string) =>
  value
    .replace(/[_-]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase())

const toStatusClassName = (status: string) => status.toLowerCase().replace(/[^a-z0-9_-]/g, '')

export const UsersTable = ({ users, loading, error, onRetry }: UsersTableProps) => (
  <div className="datatable-wrapper">
    {error ? (
      <div className="datatable-error" role="alert">
        <p className="datatable-error-message">{error}</p>
        {onRetry ? (
          <button type="button" className="primary-btn datatable-retry-btn" onClick={onRetry}>
            Retry
          </button>
        ) : null}
      </div>
    ) : null}

    <div className={`table-card ${loading ? 'table-card--loading' : ''}`}>
      <table className="users-table" aria-busy={loading} aria-label="Users list">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: SKELETON_ROWS }).map((_, index) => (
              <tr key={`skeleton-${index}`} className="table-skeleton-row">
                <td colSpan={5}>
                  <span className="table-skeleton-bar" />
                </td>
              </tr>
            ))
          ) : error ? null : users.length === 0 ? (
            <tr className="table-empty-row">
              <td colSpan={5}>
                <div className="table-empty-state">No data</div>
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.fullName}</td>
                <td title={user.email}>{user.email}</td>
                <td>{toDisplayLabel(user.role)}</td>
                <td>
                  <span className={`state-pill ${toStatusClassName(user.status)}`}>
                    {toDisplayLabel(user.status)}
                  </span>
                </td>
                <td>{user.createdAt ? formatDate(user.createdAt) : '—'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
)
