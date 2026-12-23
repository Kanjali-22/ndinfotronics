import type { ProjectItem } from '../../types/content'

const visualStyles: Record<ProjectItem['visual'], string> = {
  dashboard: 'from-navy via-slate-dark to-navy-dark',
  commerce: 'from-slate-dark via-navy to-navy-dark',
  mobile: 'from-navy-dark via-navy to-slate-dark',
  automation: 'from-navy via-navy-dark to-slate-dark',
  website: 'from-navy-dark via-slate-dark to-navy',
  uiux: 'from-slate-dark via-navy-dark to-navy',
}

export function ProjectVisual({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`relative h-48 overflow-hidden rounded-2xl bg-gradient-to-br ${visualStyles[project.visual]}`}
      aria-hidden="true"
    >
      <div className="hero-grid absolute inset-0 opacity-30" />
      <div className="absolute inset-4 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
        {project.visual === 'dashboard' ? (
          <div className="grid h-full grid-cols-[0.7fr_1.3fr] gap-2">
            <div className="space-y-2">
              <div className="h-3 rounded bg-accent/40" />
              <div className="h-3 rounded bg-white/15" />
              <div className="h-3 rounded bg-white/15" />
            </div>
            <div className="flex items-end gap-1">
              {[40, 70, 52, 84, 60].map((height) => (
                <span key={height} className="flex-1 rounded-t bg-accent/70" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        ) : null}
        {project.visual === 'commerce' ? (
          <div className="grid h-full grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-lg bg-white/10 p-2">
                <div className="h-12 rounded bg-accent/20" />
                <div className="mt-2 h-2 rounded bg-white/20" />
              </div>
            ))}
          </div>
        ) : null}
        {project.visual === 'mobile' ? (
          <div className="mx-auto flex h-full w-24 flex-col rounded-[1.2rem] border border-white/20 bg-navy-dark/70 p-2">
            <div className="mx-auto h-1.5 w-8 rounded-full bg-white/20" />
            <div className="mt-3 space-y-2">
              <div className="h-8 rounded-lg bg-accent/20" />
              <div className="h-8 rounded-lg bg-white/10" />
              <div className="h-8 rounded-lg bg-white/10" />
            </div>
          </div>
        ) : null}
        {project.visual === 'automation' ? (
          <div className="flex h-full items-center justify-center gap-3">
            <span className="h-10 w-10 rounded-full border border-accent/40 bg-accent/15" />
            <span className="h-px w-10 bg-accent/50" />
            <span className="h-12 w-12 rounded-2xl border border-white/20 bg-white/10" />
            <span className="h-px w-10 bg-accent/50" />
            <span className="h-10 w-10 rounded-full border border-accent/40 bg-accent/15" />
          </div>
        ) : null}
        {project.visual === 'website' ? (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent/70" />
              <span className="h-2 w-16 rounded bg-white/20" />
              <span className="ml-auto h-2 w-10 rounded bg-white/10" />
            </div>
            <div className="h-10 rounded-lg bg-accent/20" />
            <div className="grid flex-1 grid-cols-3 gap-2">
              <div className="rounded-lg bg-white/10" />
              <div className="rounded-lg bg-white/10" />
              <div className="rounded-lg bg-white/10" />
            </div>
          </div>
        ) : null}
        {project.visual === 'uiux' ? (
          <div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-2">
            <div className="space-y-2 rounded-lg bg-white/10 p-2">
              <div className="h-2 rounded bg-accent/50" />
              <div className="h-2 rounded bg-white/20" />
              <div className="h-2 w-2/3 rounded bg-white/15" />
            </div>
            <div className="grid grid-rows-2 gap-2">
              <div className="rounded-lg bg-accent/20" />
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/10" />
                <div className="rounded-lg bg-white/10" />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
