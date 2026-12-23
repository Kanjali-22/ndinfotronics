type FormErrorMessageProps = {
  message: string
}

export function FormErrorMessage({ message }: FormErrorMessageProps) {
  return (
    <div
      className="rounded-2xl border border-red-300 bg-red-50 px-4 py-4 text-sm leading-7 text-red-700 dark:border-red-400/30 dark:bg-red-950/40 dark:text-red-300"
      role="alert"
      aria-live="assertive"
    >
      {message}
    </div>
  )
}
