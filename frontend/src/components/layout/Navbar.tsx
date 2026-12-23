import { motion, useReducedMotion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { primaryNav } from '../../data/navigation'
import { useScrolled } from '../../hooks/useScrolled'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from './Logo'
import { MobileNavigation } from './MobileNavigation'
import { ServicesDropdown } from './ServicesDropdown'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const scrolled = useScrolled()
  const [mobileOpen, setMobileOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  return (
    <>
      <motion.header
        initial={reduceMotion ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.28 }}
        className={`sticky top-0 z-30 transition duration-300 ${
          scrolled
            ? 'border-b border-navy/10 bg-white/95 shadow-sm backdrop-blur dark:border-ndi-border dark:bg-ndi-bg/95'
            : 'border-b border-transparent bg-white/70 backdrop-blur-sm dark:bg-ndi-bg/70'
        }`}
      >
        <Container className="flex items-center justify-between gap-4 py-3">
          <Link to="/" className="shrink-0" aria-label="Neuro Dynamic Infotronics home">
            <Logo className="h-12 w-12 object-contain" priority />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {primaryNav.map((item) =>
              item.path === '/services' ? (
                <ServicesDropdown key={item.path} />
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative rounded-full px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'text-navy dark:text-white'
                        : 'text-muted hover:text-navy dark:text-slate-300 dark:hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive ? (
                        <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" aria-hidden="true" />
                      ) : null}
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <ThemeToggle />
            <Button to="/contact" variant="ghost" className="px-3 hover:translate-y-0">
              Contact Us
            </Button>
            <Button to="/get-a-quote">Get a Quote</Button>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy dark:border-white/15 dark:text-white"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </Container>
      </motion.header>

      <MobileNavigation
        key={mobileOpen ? 'mobile-open' : 'mobile-closed'}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  )
}
