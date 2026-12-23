import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { faqs } from '../../data/home'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from './SectionHeading'

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null)
  const reduceMotion = useReducedMotion()
  const baseId = useId()

  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container className="max-w-4xl">
        <Reveal>
          <SectionHeading title="Frequently Asked Questions" align="center" />
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqs.map((item, index) => {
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
                    >
                      {item.question}
                      <ChevronDown size={18} className={`shrink-0 transition ${open ? 'rotate-180' : ''}`} />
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
                    ) : null}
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
