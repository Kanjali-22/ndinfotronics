import { useEffect, useRef } from 'react'
import { useTheme } from '../../hooks/useTheme'

type Particle = {
  x: number
  y: number
  radius: number
  vx: number
  vy: number
  baseOpacity: number
  twinkleSpeed: number
  twinklePhase: number
  color: string
  glow: number
  depth: number
}

const DARK_COLORS = ['#ffffff', '#dbeafe', '#93c5fd', '#38bdf8', '#67e8f9']
const LIGHT_COLORS = ['#93c5fd', '#7dd3fc', '#67e8f9', '#cbd5e1', '#e2e8f0']

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function pickColor(colors: string[]) {
  return colors[Math.floor(Math.random() * colors.length)] ?? colors[0]
}

function createParticles(width: number, height: number, isDark: boolean, isMobile: boolean): Particle[] {
  const area = Math.max(width * height, 1)
  const density = isMobile ? 18000 : 12000
  const maxCount = isMobile ? 38 : 108
  const minCount = isMobile ? 18 : 48
  const count = Math.max(minCount, Math.min(maxCount, Math.round(area / density)))
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS

  return Array.from({ length: count }, () => {
    const radius = isDark ? randomBetween(0.6, isMobile ? 1.8 : 2.4) : randomBetween(1.1, isMobile ? 2.4 : 3.1)
    const bright = Math.random() > 0.72

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: bright ? radius * 1.25 : radius,
      vx: randomBetween(-0.16, 0.16),
      vy: randomBetween(-0.12, 0.12),
      baseOpacity: isDark ? randomBetween(bright ? 0.55 : 0.28, bright ? 0.95 : 0.7) : randomBetween(0.1, 0.25),
      twinkleSpeed: randomBetween(0.6, 1.8),
      twinklePhase: Math.random() * Math.PI * 2,
      color: pickColor(colors),
      glow: isDark ? (bright ? randomBetween(6, 12) : randomBetween(2.5, 5)) : 0,
      depth: randomBetween(0.25, 1),
    }
  })
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '')
  const r = Number.parseInt(value.slice(0, 2), 16)
  const g = Number.parseInt(value.slice(2, 4), 16)
  const b = Number.parseInt(value.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !parent || !context) {
      return
    }

    const isDark = theme === 'dark'
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    const mouse = { x: 0, y: 0, active: false }

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frameId = 0
    let running = false
    let visible = true
    let reducedMotion = motionQuery.matches
    let lastTime = 0

    const isMobile = () => window.innerWidth < 768 || coarsePointer.matches

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2)

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = createParticles(width, height, isDark, isMobile())
    }

    const drawParticle = (particle: Particle, time: number) => {
      const parallaxX = mouse.active && !reducedMotion && !isMobile() ? (mouse.x - width / 2) * particle.depth * 0.018 : 0
      const parallaxY = mouse.active && !reducedMotion && !isMobile() ? (mouse.y - height / 2) * particle.depth * 0.018 : 0
      const x = particle.x + parallaxX
      const y = particle.y + parallaxY
      const twinkle = reducedMotion ? 1 : 0.62 + 0.38 * Math.sin(time * 0.001 * particle.twinkleSpeed + particle.twinklePhase)
      const opacity = Math.min(isDark ? 1 : 0.25, particle.baseOpacity * twinkle)

      if (isDark && particle.glow > 0) {
        context.beginPath()
        context.fillStyle = hexToRgba(particle.color, opacity * 0.18)
        context.arc(x, y, particle.radius + particle.glow * 0.35, 0, Math.PI * 2)
        context.fill()
      }

      context.beginPath()
      context.fillStyle = hexToRgba(particle.color, opacity)
      context.arc(x, y, particle.radius, 0, Math.PI * 2)
      context.fill()
    }

    const render = (time: number) => {
      context.clearRect(0, 0, width, height)
      for (const particle of particles) {
        drawParticle(particle, time)
      }
    }

    const step = (time: number) => {
      if (!running) {
        return
      }

      const delta = lastTime ? Math.min(32, time - lastTime) : 16
      lastTime = time

      if (!reducedMotion) {
        const speed = delta / 16
        for (const particle of particles) {
          particle.x += particle.vx * speed
          particle.y += particle.vy * speed

          if (particle.x < -8) particle.x = width + 8
          if (particle.x > width + 8) particle.x = -8
          if (particle.y < -8) particle.y = height + 8
          if (particle.y > height + 8) particle.y = -8
        }
      }

      render(time)
      frameId = window.requestAnimationFrame(step)
    }

    const start = () => {
      if (running || !visible || document.hidden) {
        return
      }
      running = true
      lastTime = 0
      if (reducedMotion) {
        render(0)
        running = false
        return
      }
      frameId = window.requestAnimationFrame(step)
    }

    const stop = () => {
      running = false
      if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || isMobile()) {
        mouse.active = false
        return
      }
      const rect = parent.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
      mouse.active = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= rect.width && mouse.y <= rect.height
    }

    const onPointerLeave = () => {
      mouse.active = false
    }

    const onVisibility = () => {
      if (document.hidden) {
        stop()
      } else {
        start()
      }
    }

    const onMotionChange = () => {
      reducedMotion = motionQuery.matches
      stop()
      start()
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reducedMotion || !running) {
        render(performance.now())
      }
    })

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting)
        if (visible) {
          start()
        } else {
          stop()
        }
      },
      { threshold: 0.05 },
    )

    resize()
    render(0)
    resizeObserver.observe(parent)
    intersectionObserver.observe(parent)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    parent.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery.addEventListener('change', onMotionChange)
    start()

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      parent.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
