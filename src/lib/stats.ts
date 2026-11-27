import type { Session, SessionExercise, Unit } from './types'
import { formatNumber } from './units'

export interface DoneSet {
  reps: number
  weightKg: number
}

/** Sets that were actually performed (reps entered), with the weight resolved. */
export function doneSets(ex: SessionExercise): DoneSet[] {
  return ex.sets
    .filter((s) => s.reps != null && s.reps > 0)
    .map((s) => ({ reps: s.reps as number, weightKg: s.weightKg ?? ex.weightKg ?? 0 }))
}

function newestFirst(a: Session, b: Session): number {
  return a.date === b.date ? b.updatedAt - a.updatedAt : a.date < b.date ? 1 : -1
}

/** The most recent saved session before `current` that contains this exercise with sets done. */
export function lastTime(
  sessions: Session[],
  exerciseId: string,
  current: Pick<Session, 'id' | 'date'>,
): { session: Session; exercise: SessionExercise } | null {
  const candidates = sessions
    .filter((s) => s.id !== current.id && s.date <= current.date)
    .sort(newestFirst)
  for (const session of candidates) {
    const exercise = session.exercises.find((e) => e.exerciseId === exerciseId && doneSets(e).length > 0)
    if (exercise) return { session, exercise }
  }
  return null
}

/** "3 × 8 @ 22.5 kg", "8 · 8 · 7 @ 22.5 kg", or "8 @ 25 · 6 @ 20 kg". */
export function describeSets(sets: DoneSet[], unit: Unit): string {
  if (sets.length === 0) return ''
  const sameWeight = sets.every((s) => s.weightKg === sets[0].weightKg)
  const sameReps = sets.every((s) => s.reps === sets[0].reps)
  if (sameWeight) {
    const reps = sameReps && sets.length > 1 ? `${sets.length} × ${sets[0].reps}` : sets.map((s) => s.reps).join(' · ')
    return `${reps} @ ${formatNumber(sets[0].weightKg, unit)} ${unit}`
  }
  return sets.map((s) => `${s.reps} @ ${formatNumber(s.weightKg, unit)}`).join(' · ') + ` ${unit}`
}

export interface ProgressPoint {
  sessionId: string
  date: string
  heaviestKg: number
  volumeKg: number
}

/** One point per saved session that has this exercise, oldest first. */
export function progressSeries(sessions: Session[], exerciseId: string): ProgressPoint[] {
  const points: ProgressPoint[] = []
  for (const session of [...sessions].sort((a, b) => -newestFirst(a, b))) {
    const sets = session.exercises.filter((e) => e.exerciseId === exerciseId).flatMap(doneSets)
    if (sets.length === 0) continue
    points.push({
      sessionId: session.id,
      date: session.date,
      heaviestKg: Math.max(...sets.map((s) => s.weightKg)),
      volumeKg: sets.reduce((sum, s) => sum + s.reps * s.weightKg, 0),
    })
  }
  return points
}

/** Exercise ids that appear in at least one saved session with sets done. */
export function loggedExerciseIds(sessions: Session[]): Set<string> {
  const ids = new Set<string>()
  for (const s of sessions) for (const e of s.exercises) if (doneSets(e).length > 0) ids.add(e.exerciseId)
  return ids
}

/** Drops blank sets, and exercises left with no sets, before a session is saved. */
export function pruneForSave(session: Session): Session {
  return {
    ...session,
    exercises: session.exercises
      .map((e) => ({ ...e, sets: e.sets.filter((s) => s.reps != null && s.reps > 0) }))
      .filter((e) => e.sets.length > 0),
    updatedAt: Date.now(),
  }
}
