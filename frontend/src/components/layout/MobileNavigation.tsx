import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { primaryNav } from '../../data/navigation'
import { services } from '../../data/services'
import { Button } from '../ui/Button'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

type MobileNavigationProps = {
  open: boolean
  onClose: () => void
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const panelRef = useRef<HTMLElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    const getFocusable = () =>
      panel
        ? [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), textarea, input, select')]
        : []

    getFocusable()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused.current?.focus()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-0 z-40 bg-navy-dark/50 xl:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            ref={panelRef}
            className="fixed inset-y-0 right-0 z-50 flex w-[min(100%,22rem)] flex-col bg-white shadow-2xl dark:bg-ndi-bg xl:hidden"
            initial={reduceMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduceMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-navy/10 px-4 py-4 dark:border-white/10">
              <Logo className="h-11 w-11 object-contain" priority />
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy dark:border-white/15 dark:text-white"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile">
              <ul className="space-y-1">
                {primaryNav.map((item) =>
                  item.path === '/services' ? (
                    <li key={item.path}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium text-navy dark:text-white"
                        aria-expanded={servicesOpen}
                        onClick={() => setServicesOpen((current) => !current)}
                      >
                        Services
                        <ChevronDown size={16} className={`transition ${servicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {servicesOpen ? (
                        <ul className="mb-2 ml-2 space-y-1 border-l border-navy/10 pl-3 dark:border-white/10">
                          <li>
                            <NavLink
                              to="/services"
                              onClick={onClose}
                              className={({ isActive }) =>
                                `block rounded-lg px-3 py-2 text-sm ${
                                  isActive ? 'bg-surface font-semibold text-navy dark:bg-slate-dark dark:text-white' : 'text-muted dark:text-slate-300'
                                }`
                              }
                            >
                              All Services
                            </NavLink>
                          </li>
                          {services.map((service) => (
                            <li key={service.slug}>
                              <NavLink
                                to={service.path}
                                onClick={onClose}
                                className={({ isActive }) =>
                                  `block rounded-lg px-3 py-2 text-sm ${
                                    isActive ? 'bg-surface font-semibold text-navy dark:bg-slate-dark dark:text-white' : 'text-muted dark:text-slate-300'
                                  }`
                                }
                              >
                                {service.title}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ) : (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `block rounded-xl px-3 py-3 text-sm font-medium ${
                            isActive
                              ? 'bg-surface text-navy dark:bg-slate-dark dark:text-white'
                              : 'text-muted dark:text-slate-300'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-navy/10 p-4 dark:border-white/10">
              <Button to="/contact" variant="secondary" className="w-full" onClick={onClose}>
                Contact Us
              </Button>
              <Button to="/get-a-quote" className="w-full" onClick={onClose}>
                Get a Quote
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
