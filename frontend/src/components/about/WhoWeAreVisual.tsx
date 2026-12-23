export function WhoWeAreVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-accent/20" />
      <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-accent/10" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-navy/10 bg-navy-dark p-6 text-white shadow-xl dark:border-ndi-border dark:bg-ndi-elevated">
        <div className="hero-grid absolute inset-0 opacity-30" />
        <div className="relative space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-accent">Technology</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Modern tools and structured development used to solve practical business requirements.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent">Creativity</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Clear interfaces shaped around real users.</p>
            </div>
            <div className="rounded-2xl border border-accent/20 bg-accent/10 p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent">Business</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">Decisions guided by operational needs.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span>Delivery flow</span>
              <span className="text-accent">Aligned</span>
            </div>
            <div className="flex items-center gap-2">
              {['Plan', 'Design', 'Build', 'Refine'].map((item, index) => (
                <div key={item} className="flex flex-1 items-center gap-2">
                  <span className="flex-1 rounded-full bg-white/10 px-2 py-2 text-center text-[11px] text-slate-200">
                    {item}
                  </span>
                  {index < 3 ? <span className="hidden h-px w-3 bg-accent/50 sm:block" /> : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
