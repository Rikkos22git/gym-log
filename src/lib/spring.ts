/**
 * Tiny interruptible spring (Apple's damping-ratio + response model).
 * A Spring holds the live value and velocity, so retargeting mid-flight
 * starts from what is on screen and carries the current velocity.
 */
export interface SpringConfig {
  /** 1 = no overshoot; < 1 bounces. */
  damping: number
  /** Seconds to (roughly) reach the target. Not a duration. */
  response: number
}

export const SPRING_DEFAULT: SpringConfig = { damping: 1, response: 0.35 }
export const SPRING_SHEET: SpringConfig = { damping: 0.86, response: 0.32 }
export const SPRING_FLICK: SpringConfig = { damping: 0.8, response: 0.35 }

export function prefersReducedMotion(): boolean {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

export class Spring {
  value: number
  velocity = 0
  private target: number
  private raf = 0
  private last = 0
  private config: SpringConfig = SPRING_DEFAULT
  private onDone?: () => void

  constructor(
    initial: number,
    private onUpdate: (value: number) => void,
  ) {
    this.value = initial
    this.target = initial
  }

  /** Jump without animating (e.g. while dragging 1:1). */
  set(value: number) {
    this.stop()
    this.value = value
    this.target = value
    this.velocity = 0
    this.onUpdate(value)
  }

  to(target: number, config: SpringConfig = SPRING_DEFAULT, velocity?: number, onDone?: () => void) {
    this.target = target
    this.config = config
    this.onDone = onDone
    if (velocity !== undefined) this.velocity = velocity
    if (prefersReducedMotion()) {
      this.set(target)
      onDone?.()
      return
    }
    if (!this.raf) {
      this.last = performance.now()
      this.raf = requestAnimationFrame(this.tick)
    }
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  private tick = (now: number) => {
    // Integrate in small fixed steps for stability.
    let dt = Math.min((now - this.last) / 1000, 0.064)
    this.last = now
    const omega = (2 * Math.PI) / this.config.response
    const k = omega * omega
    const c = 2 * this.config.damping * omega
    while (dt > 0) {
      const step = Math.min(dt, 1 / 240)
      const force = -k * (this.value - this.target) - c * this.velocity
      this.velocity += force * step
      this.value += this.velocity * step
      dt -= step
    }
    const settled = Math.abs(this.velocity) < 0.5 && Math.abs(this.value - this.target) < 0.5
    if (settled) {
      this.value = this.target
      this.velocity = 0
      this.raf = 0
      this.onUpdate(this.value)
      const done = this.onDone
      this.onDone = undefined
      done?.()
      return
    }
    this.onUpdate(this.value)
    this.raf = requestAnimationFrame(this.tick)
  }
}

/** Apple's momentum projection: where a flick would come to rest. */
export function project(velocity: number, decelerationRate = 0.998): number {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate)
}

/** Progressive resistance past a boundary. */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot))
}
