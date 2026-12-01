import { useEffect, useRef, useState } from 'react'
import type { Unit } from '../lib/types'
import { STEP, formatNumber, fromDisplay, parseNumber, toDisplay } from '../lib/units'
import { Icon } from './Icon'

/**
 * Select the field's text on focus so a typed digit replaces it. Select now, then once more
 * after the browser's own tap handling — but only if nothing was typed in between, or a fast
 * first keystroke would be selected and overwritten by the next.
 */
export function selectOnFocus(t: HTMLInputElement) {
  const before = t.value
  t.select()
  requestAnimationFrame(() => {
    if (document.activeElement === t && t.value === before) t.select()
  })
}

/** Weight in the current unit with −/+ steppers and a typeable field. Value is kg. */
export function WeightStepper({
  valueKg,
  unit,
  onChange,
  label,
  placeholderKg,
  compact,
}: {
  valueKg: number | null
  unit: Unit
  onChange: (kg: number | null) => void
  label: string
  /** Shown faintly when empty (e.g. the exercise weight a set inherits). */
  placeholderKg?: number | null
  compact?: boolean
}) {
  const shown = valueKg == null ? '' : formatNumber(valueKg, unit).replace(/\s/g, '')
  const [text, setText] = useState(shown)
  const focused = useRef(false)
  useEffect(() => {
    if (!focused.current) setText(shown)
  }, [shown])

  const step = (dir: 1 | -1) => {
    const base = valueKg ?? placeholderKg ?? 0
    const display = toDisplay(base, unit)
    const s = STEP[unit]
    // Snap to the step grid first, so 21 kg + 2.5 → 22.5 rather than 23.5.
    const next = dir > 0 ? Math.floor(display / s + 1e-9) * s + s : Math.ceil(display / s - 1e-9) * s - s
    onChange(fromDisplay(Math.max(0, Math.round(next * 100) / 100), unit))
  }

  return (
    <div className={`stepper${compact ? ' stepper-compact' : ''}`} role="group" aria-label={label}>
      <button type="button" className="stepper-btn" aria-label={`Decrease ${label} by ${STEP[unit]} ${unit}`} onClick={() => step(-1)}>
        <Icon name="minus" />
      </button>
      <label className="stepper-value">
        <span className="visually-hidden">{label} in {unit}</span>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={text}
          placeholder={placeholderKg != null ? formatNumber(placeholderKg, unit) : '–'}
          onFocus={(e) => {
            focused.current = true
            selectOnFocus(e.currentTarget)
          }}
          onBlur={() => {
            focused.current = false
            setText(shown)
          }}
          onChange={(e) => {
            const raw = e.target.value.replace(/[^0-9.,]/g, '')
            setText(raw)
            const n = parseNumber(raw)
            onChange(n == null ? null : fromDisplay(n, unit))
          }}
        />
        <span className="stepper-unit" aria-hidden="true">
          {unit}
        </span>
      </label>
      <button type="button" className="stepper-btn" aria-label={`Increase ${label} by ${STEP[unit]} ${unit}`} onClick={() => step(1)}>
        <Icon name="plus" />
      </button>
    </div>
  )
}

/** Small integer stepper (reps in the detail sheet, planned set counts). */
export function CountStepper({
  value,
  onChange,
  label,
  min = 0,
  max = 99,
  suffix,
  placeholder,
}: {
  value: number | null
  onChange: (n: number | null) => void
  label: string
  min?: number
  max?: number
  suffix?: string
  /** Shown faintly while empty; also where + and − start from. */
  placeholder?: number | null
}) {
  const v = value ?? placeholder ?? 0
  return (
    <div className="stepper stepper-compact" role="group" aria-label={label}>
      <button type="button" className="stepper-btn" aria-label={`Fewer ${label}`} disabled={value != null && v <= min} onClick={() => onChange(Math.max(min, value == null ? v : v - 1))}>
        <Icon name="minus" />
      </button>
      <label className="stepper-value">
        <span className="visually-hidden">{label}</span>
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          value={value == null ? '' : String(value)}
          placeholder={placeholder != null ? String(placeholder) : '–'}
          onFocus={(e) => selectOnFocus(e.currentTarget)}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 2)
            onChange(digits === '' ? null : Math.min(max, Number(digits)))
          }}
        />
        {suffix && (
          <span className="stepper-unit" aria-hidden="true">
            {suffix}
          </span>
        )}
      </label>
      <button type="button" className="stepper-btn" aria-label={`More ${label}`} disabled={value != null && v >= max} onClick={() => onChange(Math.min(max, value == null ? Math.max(v, 1) : v + 1))}>
        <Icon name="plus" />
      </button>
    </div>
  )
}
