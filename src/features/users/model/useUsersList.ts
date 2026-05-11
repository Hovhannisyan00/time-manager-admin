import { useCallback, useEffect, useMemo, useState } from 'react'
import { ApiException } from '../../../shared/lib/error/normalizeApiException'
import type { UserListItem } from '../../../entities/user/model/types'
import { fetchUsersPage } from '../api/usersApi'

const DEFAULT_PAGE_SIZE = 25

export const useUsersList = () => {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [retryToken, setRetryToken] = useState(0)
  const [items, setItems] = useState<UserListItem[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const totalPages = useMemo(() => {
    if (total <= 0) {
      return 1
    }
    return Math.max(1, Math.ceil(total / pageSize))
  }, [total, pageSize])

  useEffect(() => {
    let active = true

    const run = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetchUsersPage({ page, limit: pageSize })
        if (!active) {
          return
        }
        setItems(response.items)
        setTotal(response.total)
      } catch (e) {
        if (!active) {
          return
        }
        const message =
          e instanceof ApiException
            ? e.message
            : 'Failed to load users. Please try again.'
        setError(message)
        setItems([])
        setTotal(0)
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void run()

    return () => {
      active = false
    }
  }, [page, pageSize, retryToken])

  const retry = useCallback(() => {
    setRetryToken((token) => token + 1)
  }, [])

  const setPageSizeAndReset = useCallback((next: number) => {
    setPageSize(next)
    setPage(1)
  }, [])

  return {
    page,
    setPage,
    pageSize,
    setPageSize: setPageSizeAndReset,
    items,
    total,
    totalPages,
    loading,
    error,
    retry,
  }
}
