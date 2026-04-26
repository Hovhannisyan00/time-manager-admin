interface ApiErrorAlertProps {
  title?: string
  message: string | null
}

export const ApiErrorAlert = ({ title = 'Backend Exception', message }: ApiErrorAlertProps) => {
  if (!message) {
    return null
  }

  const lines = message
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  return (
    <section className="error-box" role="alert" aria-live="polite">
      <strong>{title}</strong>
      <ul>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  )
}
