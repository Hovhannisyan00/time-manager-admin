export interface SidebarLink {
  to: string
  title: string
  permission: string
}

export interface SidebarSection {
  section: string
  permission: string
  links: SidebarLink[]
}

export const ADMIN_SIDEBAR_LINKS: SidebarSection[] = [
  {
    section: 'Admin',
    permission: 'admins',
    links: [
      {
        to: '/users',
        title: 'Users',
        permission: 'users:list',
      },
    ],
  },
]
