import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  const reduceMotion = useReducedMotion()
  const [forceVisible, setForceVisible] = useState(false)

  useEffect(() => {
    if (reduceMotion) {
      return
    }
    const timeoutId = window.setTimeout(() => setForceVisible(true), 1200)
    return () => window.clearTimeout(timeoutId)
  }, [reduceMotion])

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      animate={forceVisible ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
