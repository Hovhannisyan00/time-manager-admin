import { request } from '../../../shared/api/httpClient'
import type { UserListItem } from '../../../entities/user/model/types'

export interface UsersListParams {
  page: number
  limit: number
  sort?: string
  order?: 'asc' | 'desc'
}

export interface UsersListResponse {
  items: UserListItem[]
  total: number
}

type RawUser = Record<string, unknown>

const toOptionalString = (value: unknown): string | undefined => {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value)
  }
  if (typeof value !== 'string') {
    return undefined
  }
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

const toRole = (value: unknown): UserListItem['role'] => {
  const rawRole = toOptionalString(value)?.toLowerCase()
  if (!rawRole) {
    return 'user'
  }

  if (rawRole === 'admin' || rawRole === 'superadmin' || rawRole === 'user') {
    return rawRole
  }

  return rawRole
}

const toStatus = (value: unknown): UserListItem['status'] => {
  const rawStatus = toOptionalString(value)?.toLowerCase()
  if (!rawStatus) {
    return 'active'
  }

  if (rawStatus === 'active' || rawStatus === 'blocked' || rawStatus === 'inactive') {
    return rawStatus
  }

  return rawStatus
}

const mapRawUser = (raw: RawUser): UserListItem => {
  const fullName = toOptionalString(raw.fullName) ?? toOptionalString(raw.full_name) ?? '—'
  const email = toOptionalString(raw.email) ?? '—'
  const createdAt = toOptionalString(raw.createdAt) ?? toOptionalString(raw.created_at) ?? ''

  return {
    id: toOptionalString(raw.id) ?? '',
    fullName,
    email,
    role: toRole(raw.role),
    status: toStatus(raw.status),
    createdAt,
  }
}

const readTotal = (b: Record<string, unknown>): number => {
  const meta = b.meta
  const fromMeta =
    meta && typeof meta === 'object' && meta !== null && 'total' in meta
      ? Number((meta as Record<string, unknown>).total)
      : NaN
  const candidates = [b.total, b.count, fromMeta]
  for (const value of candidates) {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value
    }
    if (typeof value === 'string' && value.trim() !== '') {
      const n = Number(value)
      if (Number.isFinite(n)) {
        return n
      }
    }
  }
  return 0
}

const normalizeUsersListResponse = (body: unknown): UsersListResponse => {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid users list response')
  }

  const b = body as Record<string, unknown>
  const rawItems = b.items ?? b.data ?? b.users
  if (!Array.isArray(rawItems)) {
    throw new Error('Invalid users list response: items array missing')
  }

  return {
    items: rawItems.map((row) => mapRawUser(row as RawUser)),
    total: readTotal(b),
  }
}

export const fetchUsersPage = async (params: UsersListParams): Promise<UsersListResponse> => {
  const searchParams = new URLSearchParams()
  searchParams.set('page', String(params.page))
  searchParams.set('limit', String(params.limit))
  if (params.sort) {
    searchParams.set('sort', params.sort)
  }
  if (params.order) {
    searchParams.set('order', params.order)
  }

  const path = `/users?${searchParams.toString()}`
  const body = await request<unknown>(path, {
    method: 'GET',
  })

  return normalizeUsersListResponse(body)
}
