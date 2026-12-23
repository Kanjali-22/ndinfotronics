import type { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-navy/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-dark ${className}`}
    >
      {children}
    </div>
  )
}
