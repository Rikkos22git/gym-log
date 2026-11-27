/**
 * The only module that knows where data lives. Swap the bodies of
 * loadData/saveData to move off localStorage; nothing else needs to change.
 */
import type { StoreData } from './types'

const KEY = 'gym-tracker:v1'

export function emptyData(): StoreData {
  return { version: 1, exercises: [], routines: [], sessions: [], draft: null, settings: { unit: 'kg' } }
}

export function loadData(): StoreData {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? parseData(raw) : emptyData()
  } catch (err) {
    console.error('Could not read saved data', err)
    return emptyData()
  }
}

/** Returns false when the browser refused to save (storage full or blocked). */
export function saveData(data: StoreData): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch (err) {
    console.error('Could not save data', err)
    return false
  }
}

export function exportData(data: StoreData): string {
  return JSON.stringify(data, null, 2)
}

/** Parses a backup or stored blob. Throws with a readable message when it isn't ours. */
export function parseData(text: string): StoreData {
  const parsed = JSON.parse(text) as Partial<StoreData> | null
  if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
    throw new Error('This file is not a Gym Log backup.')
  }
  const base = emptyData()
  return {
    version: 1,
    exercises: Array.isArray(parsed.exercises) ? parsed.exercises : base.exercises,
    routines: Array.isArray(parsed.routines) ? parsed.routines : base.routines,
    sessions: Array.isArray(parsed.sessions) ? parsed.sessions : base.sessions,
    draft: parsed.draft ?? null,
    settings: { unit: parsed.settings?.unit === 'lb' ? 'lb' : 'kg' },
  }
}
