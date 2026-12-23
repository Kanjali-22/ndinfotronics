import { useTheme } from '../../hooks/useTheme'

type LogoProps = {
  className?: string
  showWordmark?: boolean
  tone?: 'auto' | 'onDark'
  priority?: boolean
}

export function Logo({
  className = 'h-12 w-auto',
  showWordmark = true,
  tone = 'auto',
  priority = false,
}: LogoProps) {
  const { theme } = useTheme()
  const useDarkAsset = tone === 'onDark' || theme === 'dark'
  const titleClass = tone === 'onDark' || theme === 'dark' ? 'text-white' : 'text-navy'
  const subtitleClass = tone === 'onDark' || theme === 'dark' ? 'text-slate-300' : 'text-logo-grey'

  return (
    <span className="inline-flex items-center gap-3">
      <img
        src={useDarkAsset ? '/images/ndi-logo-dark.png' : '/images/ndi-logo.png'}
        alt="Neuro Dynamic Infotronics"
        className={`object-contain ${className}`}
        width={64}
        height={64}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'low'}
      />
      {showWordmark ? (
        <span className="hidden text-left sm:block">
          <span className={`block text-sm font-semibold tracking-wide ${titleClass}`}>Neuro Dynamic</span>
          <span className={`block text-xs uppercase tracking-[0.18em] ${subtitleClass}`}>Infotronics</span>
        </span>
      ) : null}
    </span>
  )
}
