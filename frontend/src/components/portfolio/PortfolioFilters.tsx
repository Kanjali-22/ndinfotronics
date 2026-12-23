import type { PortfolioCategory } from '../../types/content'
import { portfolioFilters } from '../../data/projects'

type PortfolioFiltersProps = {
  activeFilter: 'All' | PortfolioCategory
  onChange: (filter: 'All' | PortfolioCategory) => void
}

export function PortfolioFilters({ activeFilter, onChange }: PortfolioFiltersProps) {
  return (
    <div
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      role="tablist"
      aria-label="Portfolio categories"
    >
      {portfolioFilters.map((filter) => {
        const isActive = filter === activeFilter
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 ${
              isActive
                ? 'border-navy bg-navy text-white dark:border-accent dark:bg-accent dark:text-navy-dark'
                : 'border-navy/15 bg-white text-navy hover:border-accent hover:text-accent dark:border-ndi-border dark:bg-ndi-card dark:text-ndi-text'
            }`}
          >
            {filter}
          </button>
        )
      })}
    </div>
  )
}
