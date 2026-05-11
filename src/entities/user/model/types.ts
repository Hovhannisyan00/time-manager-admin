export type UserRole = 'user' | 'admin' | 'superadmin' | (string & {})
export type UserStatus = 'active' | 'blocked' | 'inactive' | (string & {})

export interface UserListItem {
  id: string
  fullName: string
  email: string
  role: UserRole
  status: UserStatus
  createdAt: string
}
