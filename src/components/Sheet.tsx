import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Spring, SPRING_DEFAULT, SPRING_SHEET, project, rubberband } from '../lib/spring'

interface SheetProps {
  open: boolean
  onClose: () => void
  title: string
  /** Visually hide the title (it stays the dialog's accessible name). */
  hideTitle?: boolean
  leading?: ReactNode
  trailing?: ReactNode
  children: ReactNode
}

/**
 * Bottom sheet: springs up from the bottom edge, can be dragged down to dismiss
 * (velocity-projected, interruptible), Escape and backdrop tap close it.
 */
export function Sheet({ open, onClose, title, hideTitle, leading, trailing, children }: SheetProps) {
  const [mounted, setMounted] = useState(open)
  const panelRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const spring = useRef<Spring | null>(null)
  const releaseVelocity = useRef<number | undefined>(undefined)
  const restoreFocus = useRef<HTMLElement | null>(null)
  const titleId = useId()

  if (open && !mounted) setMounted(true)

  const height = () => panelRef.current?.offsetHeight ?? 600

  useLayoutEffect(() => {
    if (!mounted) return
    const panel = panelRef.current
    if (!panel) return
    if (!spring.current) {
      spring.current = new Spring(height(), (v) => {
        panel.style.transform = `translate3d(0, ${v}px, 0)`
        if (backdropRef.current) backdropRef.current.style.opacity = String(Math.max(0, Math.min(1, 1 - v / height())))
      })
      spring.current.set(height())
    }
    const v = releaseVelocity.current
    releaseVelocity.current = undefined
    if (open) spring.current.to(0, SPRING_SHEET, v)
    else
      spring.current.to(height(), v !== undefined ? SPRING_SHEET : SPRING_DEFAULT, v, () => {
        spring.current = null
        setMounted(false)
      })
  }, [open, mounted])

  // Callers pass inline onClose arrows (a new function every render). Read the latest one
  // through a ref so the effect below runs only when `open` changes — otherwise every
  // keystroke in the sheet re-ran it and yanked focus back to the dialog.
  const onCloseRef = useRef(onClose)
  useLayoutEffect(() => {
    onCloseRef.current = onClose
  })

  // Focus, scroll lock, inert background, Escape.
  useEffect(() => {
    if (!open) return
    restoreFocus.current = document.activeElement as HTMLElement | null
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const panel = panelRef.current
    // Focus an explicit target, else the dialog itself (avoids popping the iOS keyboard).
    const first = panel?.querySelector<HTMLElement>('[data-autofocus]') ?? panel
    first?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current()
    document.addEventListener('keydown', onKey)
    return () => {
      root?.removeAttribute('inert')
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      restoreFocus.current?.focus?.({ preventScroll: true })
    }
  }, [open])

  // Drag to dismiss from the grabber / header.
  const drag = useRef<{ id: number; startY: number; startV: number; samples: { y: number; t: number }[] } | null>(null)
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, input, a, select')) return
    if (!spring.current) return
    spring.current.stop()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, startY: e.clientY, startV: spring.current.value, samples: [{ y: e.clientY, t: e.timeStamp }] }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId || !spring.current) return
    let v = d.startV + (e.clientY - d.startY)
    if (v < 0) v = -rubberband(-v, height())
    spring.current.set(v)
    d.samples.push({ y: e.clientY, t: e.timeStamp })
    if (d.samples.length > 6) d.samples.shift()
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId || !spring.current) return
    drag.current = null
    const a = d.samples[0]
    const b = d.samples[d.samples.length - 1]
    const velocity = b.t > a.t ? ((b.y - a.y) / (b.t - a.t)) * 1000 : 0
    const projected = spring.current.value + project(velocity)
    if (projected > height() * 0.45) {
      releaseVelocity.current = velocity
      onClose()
    } else {
      spring.current.to(0, SPRING_SHEET, velocity)
    }
  }

  if (!mounted) return null
  return createPortal(
    <div className="sheet-layer">
      <div className="sheet-backdrop" ref={backdropRef} onClick={onClose} />
      <div
        className="sheet"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        style={{ transform: 'translate3d(0, 100%, 0)' }}
      >
        <div
          className="sheet-head"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="sheet-grabber" aria-hidden="true" />
          <div className="sheet-bar">
            <div className="sheet-bar-side">{leading}</div>
            <h2 id={titleId} className={hideTitle ? 'visually-hidden' : 'sheet-title'}>
              {title}
            </h2>
            <div className="sheet-bar-side end">{trailing}</div>
          </div>
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
