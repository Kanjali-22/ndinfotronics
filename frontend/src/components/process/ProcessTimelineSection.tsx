import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { processPageSteps } from '../../data/process'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

type LineBox = {
  top: number
  height: number
}

export function ProcessTimelineSection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [lineBox, setLineBox] = useState<LineBox>({ top: 42, height: 0 })
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  })

  useLayoutEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) {
      return
    }

    const getOffsetTop = (element: HTMLElement) => {
      let top = 0
      let node: HTMLElement | null = element
      while (node && node !== timeline) {
        top += node.offsetTop
        node = node.offsetParent as HTMLElement | null
      }
      return top
    }

    const updateLineBox = () => {
      const markers = timeline.querySelectorAll<HTMLElement>('[data-timeline-marker]')
      const firstMarker = markers[0]
      const lastMarker = markers[markers.length - 1]
      if (!firstMarker || !lastMarker) {
        return
      }

      const top = getOffsetTop(firstMarker) + firstMarker.offsetHeight / 2
      const bottom = getOffsetTop(lastMarker) + lastMarker.offsetHeight / 2

      setLineBox({
        top,
        height: Math.max(0, bottom - top),
      })
    }

    updateLineBox()
    const observer = new ResizeObserver(updateLineBox)
    observer.observe(timeline)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-white pb-16 dark:bg-ndi-bg sm:pb-20">
      <Container>
        <div
          ref={timelineRef}
          role="list"
          className="relative mx-auto max-w-5xl space-y-10 md:space-y-12 xl:max-w-[66rem] xl:space-y-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[1.125rem] z-0 w-[2px] -translate-x-1/2 md:left-1/2"
            style={{ top: lineBox.top, height: lineBox.height }}
          >
            <div className="absolute inset-0 rounded-full bg-accent/20 dark:bg-accent/15" />
            {reduceMotion ? (
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-sky-300 via-accent to-cyan-200 shadow-[0_0_14px_rgba(56,189,248,0.45)]" />
            ) : (
              <motion.div
                className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-gradient-to-b from-sky-300 via-accent to-cyan-200 shadow-[0_0_14px_rgba(56,189,248,0.5)]"
                style={{ scaleY: scrollYProgress }}
              />
            )}
          </div>

          {processPageSteps.map((step, index) => {
            const Icon = step.icon
            const alignRight = index % 2 === 1
            return (
              <Reveal key={step.number} delay={index * 0.04}>
                <div role="listitem" className="relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0 xl:gap-20">
                  <span
                    data-timeline-marker=""
                    className="absolute left-0 top-6 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-[11px] font-semibold text-white shadow-[0_0_16px_rgba(56,189,248,0.35)] dark:bg-accent dark:text-navy-dark md:left-1/2 md:-translate-x-1/2"
                  >
                    {step.number}
                  </span>
                  <article
                    className={`rounded-2xl border border-navy/10 bg-white p-5 dark:border-ndi-border dark:bg-ndi-card ${
                      alignRight ? 'md:col-start-2' : 'md:col-start-1'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy/10 text-navy dark:bg-accent/15 dark:text-accent">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-navy dark:text-ndi-text">{step.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-muted dark:text-ndi-muted">{step.description}</p>
                      </div>
                    </div>
                  </article>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
