import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, label, select'
const TEXT_SELECTOR = 'input, textarea, [contenteditable="true"]'

function canUseCustomCursor() {
  return window.matchMedia('(pointer: fine) and (hover: hover)').matches
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (hover: hover)')
    const sync = () => setEnabled(media.matches && canUseCustomCursor())
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor', 'is-selecting-text', 'is-text-cursor')
      return
    }

    const cursor = cursorRef.current
    if (!cursor) {
      return
    }

    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const target = { x: position.x, y: position.y }
    let hovering = false
    let visible = false
    let frameId = 0

    const render = () => {
      const ease = reduceMotion.matches ? 1 : 0.22
      position.x += (target.x - position.x) * ease
      position.y += (target.y - position.y) * ease
      const scale = hovering ? 1.35 : 1
      cursor.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${scale})`
      frameId = window.requestAnimationFrame(render)
    }

    const setVisible = (next: boolean) => {
      visible = next
      cursor.style.opacity = next ? '1' : '0'
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return
      }
      target.x = event.clientX
      target.y = event.clientY
      if (!visible) {
        position.x = target.x
        position.y = target.y
        setVisible(true)
      }
    }

    const onPointerOver = (event: PointerEvent) => {
      const node = event.target
      if (!(node instanceof Element)) {
        return
      }
      const textTarget = node.closest(TEXT_SELECTOR)
      root.classList.toggle('is-text-cursor', Boolean(textTarget))
      hovering = Boolean(node.closest(INTERACTIVE_SELECTOR)) && !textTarget
      cursor.classList.toggle('is-hovering', hovering)
    }

    const onPointerLeave = () => {
      setVisible(false)
      hovering = false
      cursor.classList.remove('is-hovering')
    }

    const onSelectionChange = () => {
      const selected = Boolean(window.getSelection()?.toString())
      root.classList.toggle('is-selecting-text', selected)
      if (selected) {
        setVisible(false)
      }
    }

    frameId = window.requestAnimationFrame(render)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerover', onPointerOver, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)
    document.addEventListener('selectionchange', onSelectionChange)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('mouseleave', onPointerLeave)
      document.removeEventListener('selectionchange', onSelectionChange)
      root.classList.remove('has-custom-cursor', 'is-selecting-text', 'is-text-cursor')
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  return <div ref={cursorRef} className="ndi-cursor" aria-hidden="true" />
}
