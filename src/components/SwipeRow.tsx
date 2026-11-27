import { useEffect, useRef, type ReactNode } from 'react'
import { Spring, SPRING_DEFAULT, SPRING_FLICK, project, rubberband } from '../lib/spring'
import { Icon } from './Icon'

const ACTION = 88

/**
 * A row that swipes left to reveal Delete. A long, fast swipe fires it directly.
 * The visible Delete button is also reachable by keyboard/VoiceOver when open,
 * and callers always offer another delete path (e.g. in the detail view).
 */
export function SwipeRow({
  children,
  onDelete,
  label,
}: {
  children: ReactNode
  onDelete: () => void
  /** What gets deleted, for the button's accessible name. */
  label: string
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const spring = useRef<Spring | null>(null)
  const g = useRef<{ id: number; x0: number; y0: number; v0: number; locked: 'x' | 'y' | null; samples: { x: number; t: number }[] } | null>(null)
  const suppressClick = useRef(false)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    spring.current = new Spring(0, (v) => {
      el.style.transform = v === 0 ? '' : `translate3d(${v}px,0,0)`
      rowRef.current?.style.setProperty('--reveal', String(Math.min(1, -v / ACTION)))
    })
    return () => spring.current?.stop()
  }, [])

  const close = () => spring.current?.to(0, SPRING_DEFAULT)

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    spring.current?.stop()
    g.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, v0: spring.current?.value ?? 0, locked: null, samples: [{ x: e.clientX, t: e.timeStamp }] }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = g.current
    if (!s || s.id !== e.pointerId || !spring.current) return
    const dx = e.clientX - s.x0
    const dy = e.clientY - s.y0
    if (!s.locked) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return
      s.locked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
      if (s.locked === 'x') e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (s.locked !== 'x') return
    let v = s.v0 + dx
    if (v > 0) v = rubberband(v, 120)
    spring.current.set(v)
    s.samples.push({ x: e.clientX, t: e.timeStamp })
    if (s.samples.length > 6) s.samples.shift()
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = g.current
    g.current = null
    if (!s || s.id !== e.pointerId || s.locked !== 'x' || !spring.current) return
    suppressClick.current = true
    const a = s.samples[0]
    const b = s.samples[s.samples.length - 1]
    const velocity = b.t > a.t ? ((b.x - a.x) / (b.t - a.t)) * 1000 : 0
    const width = rowRef.current?.offsetWidth ?? 390
    const projected = spring.current.value + project(velocity, 0.99)
    if (projected < -width * 0.6) {
      spring.current.to(0, SPRING_DEFAULT, velocity)
      onDelete()
    } else if (projected < -ACTION / 2) {
      spring.current.to(-ACTION, SPRING_FLICK, velocity)
    } else {
      spring.current.to(0, SPRING_FLICK, velocity)
    }
  }
  const onClickCapture = (e: React.MouseEvent) => {
    if (suppressClick.current) {
      suppressClick.current = false
      e.preventDefault()
      e.stopPropagation()
    } else if ((spring.current?.value ?? 0) < -1) {
      e.preventDefault()
      e.stopPropagation()
      close()
    }
  }

  return (
    <div className="swipe-row" ref={rowRef}>
      <button
        type="button"
        className="swipe-action"
        aria-label={`Delete ${label}`}
        onClick={() => {
          close()
          onDelete()
        }}
        tabIndex={-1}
      >
        <Icon name="trash" />
        <span>Delete</span>
      </button>
      <div
        className="swipe-content"
        ref={contentRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
      >
        {children}
      </div>
    </div>
  )
}
