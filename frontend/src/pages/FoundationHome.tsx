import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PageContainer } from '../components/ui/PageContainer'

const swatches = [
  { name: 'Primary Navy', value: '#35496D', className: 'bg-navy' },
  { name: 'Dark Navy', value: '#101827', className: 'bg-navy-dark' },
  { name: 'Secondary Dark', value: '#1E293B', className: 'bg-slate-dark' },
  { name: 'Accent Blue', value: '#38BDF8', className: 'bg-accent' },
  { name: 'Light Background', value: '#F3F5F9', className: 'bg-surface border border-navy/10' },
  { name: 'Logo Grey', value: '#666666', className: 'bg-logo-grey' },
]

export function FoundationHome() {
  return (
    <>
      <section className="bg-surface dark:bg-slate-dark">
        <PageContainer className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Phase 1 foundation</p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-navy dark:text-white sm:text-5xl">
              Neuro Dynamic Infotronics
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted dark:text-slate-300">
              The official logo, brand palette, routing, and light/dark theme are now in place. Global navigation and
              footer are available while the remaining pages are completed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/about">View routing</Button>
              <Button to="/services" variant="secondary">
                Open services route
              </Button>
            </div>
          </div>
          <Card className="flex items-center justify-center bg-navy-dark p-10 dark:bg-navy-dark">
            <img
              src="/images/ndi-logo.png"
              alt="Official Neuro Dynamic Infotronics logo"
              className="h-56 w-56 object-contain"
            />
          </Card>
        </PageContainer>
      </section>

      <PageContainer>
        <h2 className="text-2xl font-semibold text-navy dark:text-white">Brand palette</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((swatch) => (
            <Card key={swatch.name} className="flex items-center gap-4">
              <span className={`h-12 w-12 rounded-xl ${swatch.className}`} />
              <span>
                <span className="block font-medium text-navy dark:text-white">{swatch.name}</span>
                <span className="text-sm text-muted">{swatch.value}</span>
              </span>
            </Card>
          ))}
        </div>
      </PageContainer>
    </>
  )
}
