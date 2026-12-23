import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  to?: string
  onClick?: MouseEventHandler<HTMLElement>
}

const variants = {
  primary:
    'bg-navy text-white hover:bg-navy-dark dark:bg-accent dark:text-navy-dark dark:hover:bg-sky-300',
  secondary:
    'border border-navy/20 bg-white text-navy hover:border-accent hover:text-accent dark:border-ndi-border dark:bg-ndi-card dark:text-ndi-text',
  ghost: 'text-navy hover:text-accent dark:text-white',
}

export function Button({
  children,
  variant = 'primary',
  to,
  className = '',
  onClick,
  ...props
}: ButtonProps) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-60 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
