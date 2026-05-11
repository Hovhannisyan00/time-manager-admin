interface AdminPageHeaderProps {
  badge: string
  title: string
  subtitle: string
}

export const AdminPageHeader = ({ badge, title, subtitle }: AdminPageHeaderProps) => (
  <div className="admin-page-header">
    <p className="badge">{badge}</p>
    <h2>{title}</h2>
    <p className="subtitle">{subtitle}</p>
  </div>
)
