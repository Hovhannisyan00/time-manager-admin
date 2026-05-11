import { AdminPageHeader } from '../../../shared/ui/AdminPageHeader'
import { TablePagination } from '../../../shared/ui/TablePagination'
import { UsersTable } from '../../../entities/user/ui/UsersTable'
import { useUsersList } from '../model/useUsersList'

export const UsersListSection = () => {
  const {
    page,
    setPage,
    pageSize,
    setPageSize,
    items,
    total,
    totalPages,
    loading,
    error,
    retry,
  } = useUsersList()

  return (
    <section className="admin-page datatable-section">
      <AdminPageHeader badge="Admin" title="Users Table" subtitle="Manage users in your admin panel." />

      <UsersTable users={items} loading={loading} error={error} onRetry={retry} />

      <TablePagination
        page={page}
        totalPages={totalPages}
        totalItems={total}
        pageSize={pageSize}
        loading={loading}
        onPageChange={(nextPage) => setPage(Math.min(Math.max(1, nextPage), totalPages))}
        onPageSizeChange={setPageSize}
      />
    </section>
  )
}
