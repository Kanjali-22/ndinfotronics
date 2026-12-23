import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

const fieldClassName =
  'mt-2 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy transition placeholder:text-muted/80 focus:border-accent dark:border-ndi-border dark:bg-ndi-card dark:text-ndi-text dark:placeholder:text-ndi-muted/80'

type SharedProps = {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
}

type InputFieldProps = SharedProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: 'input'
  }

type TextareaFieldProps = SharedProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: 'textarea'
  }

type SelectFieldProps = SharedProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    as: 'select'
    children: ReactNode
  }

type FormFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps

export function FormField(props: FormFieldProps) {
  const { id, label, error, hint, required, as = 'input', className = '', children, ...rest } = props as FormFieldProps & {
    children?: ReactNode
  }
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined
  const invalid = Boolean(error)

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy dark:text-ndi-text">
        {label}
        {required ? (
          <span className="ml-1 text-accent" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-2 text-xs font-medium text-muted dark:text-ndi-muted">Optional</span>
        )}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          aria-required={required}
          className={`${fieldClassName} min-h-36 resize-y ${className}`}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : as === 'select' ? (
        <select
          id={id}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          aria-required={required}
          className={`${fieldClassName} ${className}`}
          {...(rest as SelectHTMLAttributes<HTMLSelectElement>)}
        >
          {children}
        </select>
      ) : (
        <input
          id={id}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          aria-required={required}
          className={`${fieldClassName} ${className}`}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted dark:text-ndi-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
