import type { InputHTMLAttributes } from 'react'

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export const TextInput = ({ label, id, ...props }: TextInputProps) => (
  <label className="field-group" htmlFor={id}>
    <span>{label}</span>
    <input id={id} className="field-input" {...props} />
  </label>
)
