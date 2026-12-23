import { motion, useReducedMotion } from 'framer-motion'

export function HeroVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="relative mx-auto w-full max-w-xl"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15 }}
      aria-hidden="true"
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.22),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(53,73,109,0.18),transparent_46%)]" />
      <div className="hero-grid absolute inset-0 rounded-[1.75rem] opacity-70" />

      <svg className="absolute inset-0 h-full w-full text-accent/40" viewBox="0 0 520 460" fill="none">
        <path d="M48 86 L168 142 L292 78 L438 128" stroke="currentColor" strokeWidth="1.2" />
        <path d="M92 352 L214 286 L338 338 L470 274" stroke="currentColor" strokeWidth="1.2" />
        <path d="M168 142 L214 286" stroke="currentColor" strokeWidth="1.2" />
        <path d="M292 78 L338 338" stroke="currentColor" strokeWidth="1.2" />
        {[
          [48, 86],
          [168, 142],
          [292, 78],
          [438, 128],
          [92, 352],
          [214, 286],
          [338, 338],
          [470, 274],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="currentColor" />
        ))}
      </svg>

      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-navy-dark/90 p-4 shadow-2xl backdrop-blur-md dark:border-ndi-border dark:bg-ndi-elevated/90">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Operations console</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-[0.72fr_1.28fr]">
          <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-3">
            {['Overview', 'Workflows', 'Modules', 'Reports'].map((item, index) => (
              <div
                key={item}
                className={`rounded-xl px-3 py-2 text-xs ${
                  index === 0 ? 'bg-accent/15 text-accent' : 'text-slate-300'
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {['Active', 'Queued', 'Synced'].map((label) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">{label}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10">
                    <div className="h-1.5 w-2/3 rounded-full bg-accent/80" />
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="mb-3 flex items-end gap-2">
                {[42, 68, 54, 80, 61, 90, 73].map((height) => (
                  <span
                    key={height}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-navy to-accent/80"
                    style={{ height }}
                  />
                ))}
              </div>
              <div className="h-px bg-white/10" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="h-10 rounded-xl bg-white/5" />
                <div className="h-10 rounded-xl bg-accent/10" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute -left-3 top-10 hidden rounded-2xl border border-white/15 bg-white/90 p-3 shadow-lg backdrop-blur dark:border-ndi-border dark:bg-ndi-card/90 sm:block"
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted dark:text-slate-400">Interface panel</p>
        <p className="mt-1 text-sm font-semibold text-navy dark:text-white">Design system</p>
      </motion.div>

      <motion.div
        className="absolute -right-2 bottom-8 hidden rounded-2xl border border-accent/20 bg-navy px-4 py-3 text-white shadow-lg sm:block"
        animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-[10px] uppercase tracking-[0.16em] text-accent">Connected nodes</p>
        <p className="mt-1 text-sm font-semibold">Secure workflow</p>
      </motion.div>
    </motion.div>
  )
}
