type FormSuccessMessageProps = {
  message: string
}

export function FormSuccessMessage({ message }: FormSuccessMessageProps) {
  return (
    <div
      className="rounded-2xl border border-accent/30 bg-accent/10 px-4 py-4 text-sm leading-7 text-navy dark:text-ndi-text"
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  )
}
