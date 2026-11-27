export type Unit = 'kg' | 'lb'

/** A movement you train, with how many sets you usually do. */
export interface Exercise {
  id: string
  name: string
  defaultSets: number
}

/** A named group of exercises, e.g. "Push day". Shown as "Workouts" in the UI. */
export interface Routine {
  id: string
  name: string
  exerciseIds: string[]
}

/** One set. weightKg null = uses the exercise's weight for this session. */
export interface LoggedSet {
  id: string
  reps: number | null
  weightKg: number | null
}

export interface SessionExercise {
  id: string
  exerciseId: string
  /** The weight used for every set unless a set overrides it. */
  weightKg: number | null
  sets: LoggedSet[]
}

/** A dated training session (the draft on Today, or a saved one in History). */
export interface Session {
  id: string
  date: string // YYYY-MM-DD, local
  routineId: string | null
  name: string
  exercises: SessionExercise[]
  updatedAt: number
}

export interface Settings {
  unit: Unit
}

export interface StoreData {
  version: 1
  exercises: Exercise[]
  routines: Routine[]
  sessions: Session[]
  draft: Session | null
  settings: Settings
}
