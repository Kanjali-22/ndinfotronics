import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useId, useState, type KeyboardEvent } from 'react'
import type { FaqItem } from '../../../types/content'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../home/SectionHeading'

type ServiceDetailFaqProps = {
  heading: string
  items: FaqItem[]
}

export function ServiceDetailFaq({ heading, items }: ServiceDetailFaqProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)
  const reduceMotion = useReducedMotion()
  const baseId = useId()

  const focusButton = (index: number) => {
    const item = items[index]
    if (!item) {
      return
    }
    document.getElementById(`${baseId}-button-${item.id}`)?.focus()
  }

  const onButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusButton((index + 1) % items.length)
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusButton((index - 1 + items.length) % items.length)
    }
    if (event.key === 'Home') {
      event.preventDefault()
      focusButton(0)
    }
    if (event.key === 'End') {
      event.preventDefault()
      focusButton(items.length - 1)
    }
  }

  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container className="max-w-4xl">
        <Reveal>
          <SectionHeading title={heading} align="center" />
        </Reveal>
        <div className="mt-10 space-y-3">
          {items.map((item, index) => {
            const open = openId === item.id
            const buttonId = `${baseId}-button-${item.id}`
            const panelId = `${baseId}-panel-${item.id}`

            return (
              <Reveal key={item.id} delay={index * 0.03}>
                <article className="overflow-hidden rounded-2xl border border-navy/10 bg-surface dark:border-ndi-border dark:bg-ndi-card">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-navy dark:text-ndi-text"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(open ? null : item.id)}
                      onKeyDown={(event) => onButtonKeyDown(event, index)}
                    >
                      {item.question}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`shrink-0 transition ${open ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <p className="px-5 pb-5 text-sm leading-7 text-muted dark:text-ndi-muted">{item.answer}</p>
                      </motion.div>
                    ) : (
                      <div id={panelId} role="region" aria-labelledby={buttonId} hidden />
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
