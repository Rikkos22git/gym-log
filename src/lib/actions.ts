/** Pure state transitions. Each takes the store and returns a new one. */
import type { Exercise, Routine, Session, SessionExercise, StoreData } from './types'
import { todayISO } from './dates'
import { pruneForSave, lastTime } from './stats'

export const uid = () => crypto.randomUUID()

export const normalizeName = (name: string) => name.trim().replace(/\s+/g, ' ')
const key = (name: string) => normalizeName(name).toLowerCase()

export function findExerciseByName(data: StoreData, name: string): Exercise | undefined {
  return data.exercises.find((e) => key(e.name) === key(name))
}

/** Returns the store plus the exercise (existing one when the name already exists). */
export function ensureExercise(data: StoreData, name: string, defaultSets = 3): [StoreData, Exercise] {
  const existing = findExerciseByName(data, name)
  if (existing) return [data, existing]
  const exercise: Exercise = { id: uid(), name: normalizeName(name), defaultSets }
  return [{ ...data, exercises: [...data.exercises, exercise] }, exercise]
}

/** Adds a prepared exercise unless one with the same name already exists. */
export function addExercise(data: StoreData, exercise: Exercise): StoreData {
  if (data.exercises.some((e) => e.id === exercise.id) || findExerciseByName(data, exercise.name)) return data
  return { ...data, exercises: [...data.exercises, exercise] }
}

export function updateExercise(data: StoreData, id: string, patch: Partial<Omit<Exercise, 'id'>>): StoreData {
  return { ...data, exercises: data.exercises.map((e) => (e.id === id ? { ...e, ...patch } : e)) }
}

/** A session row for an exercise: planned set count, weight carried from last time. */
export function newSessionExercise(data: StoreData, exercise: Exercise, session: Pick<Session, 'id' | 'date'>): SessionExercise {
  const prev = lastTime(data.sessions, exercise.id, session)
  const weightKg = prev ? (prev.exercise.weightKg ?? prev.exercise.sets[0]?.weightKg ?? null) : null
  return {
    id: uid(),
    exerciseId: exercise.id,
    weightKg,
    sets: Array.from({ length: Math.max(1, exercise.defaultSets) }, () => ({ id: uid(), reps: null, weightKg: null })),
  }
}

export function startSession(data: StoreData, routine: Routine | null): StoreData {
  const base = { id: uid(), date: todayISO() }
  const exercises = routine
    ? routine.exerciseIds
        .map((id) => data.exercises.find((e) => e.id === id))
        .filter((e): e is Exercise => !!e)
        .map((e) => newSessionExercise(data, e, base))
    : []
  const draft: Session = {
    ...base,
    routineId: routine?.id ?? null,
    name: routine?.name ?? 'Workout',
    exercises,
    updatedAt: Date.now(),
  }
  return { ...data, draft }
}

export function saveDraft(data: StoreData): StoreData {
  if (!data.draft) return data
  return { ...data, sessions: [...data.sessions, pruneForSave(data.draft)], draft: null }
}

export function upsertSession(data: StoreData, session: Session): StoreData {
  const pruned = pruneForSave(session)
  return { ...data, sessions: data.sessions.map((s) => (s.id === session.id ? pruned : s)) }
}

export function deleteSession(data: StoreData, id: string): StoreData {
  return { ...data, sessions: data.sessions.filter((s) => s.id !== id) }
}

export function upsertRoutine(data: StoreData, routine: Routine): StoreData {
  const exists = data.routines.some((r) => r.id === routine.id)
  return {
    ...data,
    routines: exists ? data.routines.map((r) => (r.id === routine.id ? routine : r)) : [...data.routines, routine],
  }
}

export function deleteRoutine(data: StoreData, id: string): StoreData {
  return { ...data, routines: data.routines.filter((r) => r.id !== id) }
}

/** Whether a session has at least one set with reps (i.e. something to save). */
export function hasDoneSets(session: Session): boolean {
  return session.exercises.some((e) => e.sets.some((s) => s.reps != null && s.reps > 0))
}
