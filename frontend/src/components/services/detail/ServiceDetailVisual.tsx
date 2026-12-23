import type { ServiceDetailVisual as ServiceDetailVisualName } from '../../../types/content'

type ServiceDetailVisualProps = {
  visual: ServiceDetailVisualName
}

export function ServiceDetailVisual({ visual }: ServiceDetailVisualProps) {
  return (
    <div className="relative" aria-hidden="true">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-accent/20" />
      <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-accent/10" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-navy/10 bg-navy-dark p-5 text-white shadow-xl dark:border-ndi-border dark:bg-ndi-elevated sm:p-6">
        <div className="hero-grid absolute inset-0 opacity-30" />
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="ml-3 h-2 flex-1 rounded bg-white/10" />
          </div>
          <div className="space-y-4 p-4 sm:p-5">
            {visual === 'website' ? <WebsiteVisual /> : <GenericVisual visual={visual} />}
          </div>
        </div>
      </div>
    </div>
  )
}

function WebsiteVisual() {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="h-2.5 w-20 rounded bg-accent/50" />
        <div className="hidden gap-2 sm:flex">
          <span className="h-2 w-10 rounded bg-white/15" />
          <span className="h-2 w-10 rounded bg-white/15" />
          <span className="h-2 w-10 rounded bg-white/15" />
        </div>
      </div>
      <div className="rounded-xl bg-accent/15 p-4">
        <div className="h-3 w-2/3 rounded bg-white/30" />
        <div className="mt-3 h-2 w-full rounded bg-white/15" />
        <div className="mt-2 h-2 w-4/5 rounded bg-white/15" />
        <div className="mt-4 h-8 w-28 rounded-full bg-accent/40" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="h-16 rounded-xl bg-white/10" />
        <div className="h-16 rounded-xl bg-white/10" />
        <div className="h-16 rounded-xl bg-accent/20" />
      </div>
    </>
  )
}

function GenericVisual({ visual }: { visual: ServiceDetailVisualName }) {
  return (
    <div className="space-y-3">
      <p className="text-[11px] uppercase tracking-[0.18em] text-accent">{visual}</p>
      <div className="h-20 rounded-xl bg-white/10" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-14 rounded-xl bg-white/10" />
        <div className="h-14 rounded-xl bg-accent/20" />
      </div>
    </div>
  )
}
