import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { services } from '../../data/services'

type ServicesDropdownProps = {
  onNavigate?: () => void
}

export function ServicesDropdown({ onNavigate }: ServicesDropdownProps) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const location = useLocation()
  const menuId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const hoveringRef = useRef(false)
  const servicesActive = location.pathname.startsWith('/services')

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        hoveringRef.current = true
        setOpen(true)
      }}
      onMouseLeave={() => {
        hoveringRef.current = false
        setOpen(false)
      }}
    >
      <button
        type="button"
        className={`relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${
          servicesActive
            ? 'text-navy dark:text-white'
            : 'text-muted hover:text-navy dark:text-slate-300 dark:hover:text-white'
        }`}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => {
          if (hoveringRef.current) {
            setOpen(true)
            return
          }
          setOpen((current) => !current)
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            setOpen(true)
          }
        }}
      >
        Services
        <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
        {servicesActive ? (
          <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-accent" aria-hidden="true" />
        ) : null}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="menu"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 top-full z-50 mt-3 w-[34rem] -translate-x-1/2 rounded-2xl border border-navy/10 bg-white p-3 shadow-xl dark:border-ndi-border dark:bg-ndi-elevated"
          >
            <div className="grid grid-cols-2 gap-1">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <NavLink
                    key={service.slug}
                    to={service.path}
                    role="menuitem"
                    onClick={() => {
                      setOpen(false)
                      onNavigate?.()
                    }}
                    className={({ isActive }) =>
                      `flex gap-3 rounded-xl p-3 transition hover:bg-surface dark:hover:bg-navy-dark ${
                        isActive ? 'bg-surface dark:bg-navy-dark' : ''
                      }`
                    }
                  >
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy/10 text-navy dark:bg-accent/15 dark:text-accent">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-navy dark:text-white">{service.title}</span>
                      <span className="mt-1 block text-xs leading-5 text-muted dark:text-slate-300">
                        {service.shortDescription}
                      </span>
                    </span>
                  </NavLink>
                )
              })}
            </div>
            <NavLink
              to="/services"
              className="mt-2 block rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-surface dark:text-accent dark:hover:bg-navy-dark"
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
            >
              View all services
            </NavLink>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
