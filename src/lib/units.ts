import type { Unit } from './types'

const KG_PER_LB = 0.45359237

/** Stepper increment in the display unit. */
export const STEP: Record<Unit, number> = { kg: 2.5, lb: 5 }

export function toDisplay(kg: number, unit: Unit): number {
  const v = unit === 'kg' ? kg : kg / KG_PER_LB
  return Math.round(v * 100) / 100
}

export function fromDisplay(value: number, unit: Unit): number {
  return unit === 'kg' ? value : value * KG_PER_LB
}

const fmt = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const fmtLb = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 })
const fmtWhole = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 })

/** "22.5" (no unit). */
export function formatNumber(kg: number, unit: Unit): string {
  return (unit === 'kg' ? fmt : fmtLb).format(toDisplay(kg, unit))
}

/** "22.5 kg". */
export function formatWeight(kg: number, unit: Unit): string {
  return `${formatNumber(kg, unit)} ${unit}`
}

/** Volumes are big numbers: no decimals. "4,320 kg". */
export function formatVolume(kg: number, unit: Unit): string {
  return `${fmtWhole.format(toDisplay(kg, unit))} ${unit}`
}

/** Parses user input like "22,5" or "22.5" into display units; null when empty/invalid. */
export function parseNumber(text: string): number | null {
  const t = text.trim().replace(',', '.')
  if (t === '') return null
  const n = Number(t)
  return Number.isFinite(n) && n >= 0 ? n : null
}
