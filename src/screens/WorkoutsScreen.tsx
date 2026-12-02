import { useState } from 'react'
import { useStore } from '../lib/store'
import { addExercise, deleteRoutine, normalizeName, uid, updateExercise, upsertRoutine } from '../lib/actions'
import type { Exercise, Routine, StoreData } from '../lib/types'
import { Sheet } from '../components/Sheet'
import { SwipeRow } from '../components/SwipeRow'
import { ConfirmSheet } from '../components/ConfirmSheet'
import { ExerciseInput } from '../components/ExerciseInput'
import { CountStepper } from '../components/Fields'
import { Icon } from '../components/Icon'

interface Item {
  exerciseId: string
  name: string
  sets: number
  isNew: boolean
}

interface EditState {
  routineId: string | null
  name: string
  items: Item[]
}

function toEdit(data: StoreData, routine: Routine | null): EditState {
  return {
    routineId: routine?.id ?? null,
    name: routine?.name ?? '',
    items: (routine?.exerciseIds ?? [])
      .map((id) => data.exercises.find((e) => e.id === id))
      .filter((e): e is Exercise => !!e)
      .map((e) => ({ exerciseId: e.id, name: e.name, sets: e.defaultSets, isNew: false })),
  }
}

export function WorkoutsScreen() {
  const { data, update } = useStore()
  const [edit, setEdit] = useState<EditState | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Routine | null>(null)
  const [error, setError] = useState<string | null>(null)

  const open = (routine: Routine | null) => {
    setEdit(toEdit(data, routine))
    setError(null)
    setSheetOpen(true)
  }

  const save = () => {
    if (!edit) return
    const name = normalizeName(edit.name)
    if (!name) return setError('Give this workout a name, like “Push day”.')
    if (edit.items.length === 0) return setError('Add at least one exercise.')
    const names = edit.items.map((i) => normalizeName(i.name).toLowerCase())
    if (names.some((n) => !n)) return setError('Every exercise needs a name.')
    const clash = edit.items.find((i) =>
      data.exercises.some((e) => e.id !== i.exerciseId && e.name.toLowerCase() === normalizeName(i.name).toLowerCase()),
    )
    if (clash || new Set(names).size !== names.length) return setError(`There's already an exercise called “${normalizeName(clash?.name ?? '')}”.`)

    const routine: Routine = { id: edit.routineId ?? uid(), name, exerciseIds: edit.items.map((i) => i.exerciseId) }
    update((d) => {
      let next = d
      for (const i of edit.items) {
        const patch = { name: normalizeName(i.name), defaultSets: i.sets }
        next = i.isNew ? addExercise(next, { id: i.exerciseId, ...patch }) : updateExercise(next, i.exerciseId, patch)
      }
      return upsertRoutine(next, routine)
    })
    setSheetOpen(false)
  }

  const setItems = (fn: (items: Item[]) => Item[]) => setEdit((e) => e && { ...e, items: fn(e.items) })
  const move = (index: number, dir: -1 | 1) =>
    setItems((items) => {
      const next = [...items]
      const [it] = next.splice(index, 1)
      next.splice(index + dir, 0, it)
      return next
    })

  return (
    <div className="screen">
      <header className="screen-head screen-head-action">
        <div>
          <h1>Workouts</h1>
          <p className="screen-sub">Your plans. Start one from Today.</p>
        </div>
        <button type="button" className="btn btn-secondary btn-small" onClick={() => open(null)}>
          <Icon name="plus" size={20} /> New
        </button>
      </header>

      {data.routines.length === 0 ? (
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">
            <Icon name="list" />
          </span>
          <p className="empty-title">No workouts yet</p>
          <p>A workout is a named group of exercises, like Push day: incline dumbbell press, 3 sets; overhead press, 3 sets.</p>
          <button type="button" className="btn btn-secondary" onClick={() => open(null)}>
            <Icon name="plus" size={20} />
            Create your first workout
          </button>
        </div>
      ) : (
        <ul className="list list-icons">
          {data.routines.map((r) => {
            const exs = r.exerciseIds.map((id) => data.exercises.find((e) => e.id === id)).filter((e): e is Exercise => !!e)
            return (
              <li key={r.id}>
                <SwipeRow label={r.name} onDelete={() => setPendingDelete(r)}>
                  <button type="button" className="list-row list-row-button" onClick={() => open(r)}>
                    <Icon name="list" className="list-icon" />
                    <span className="list-main">
                      <span className="list-title">{r.name}</span>
                      <span className="list-sub">{exs.map((e) => `${e.name} ×${e.defaultSets}`).join(', ') || 'No exercises'}</span>
                    </span>
                    <Icon name="chevronRight" className="list-chevron" />
                  </button>
                </SwipeRow>
              </li>
            )
          })}
        </ul>
      )}

      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={edit?.routineId ? 'Edit workout' : 'New workout'}
        leading={
          <button type="button" className="btn-text" onClick={() => setSheetOpen(false)}>
            Cancel
          </button>
        }
        trailing={
          <button type="button" className="btn-text btn-text-strong" onClick={save}>
            Save
          </button>
        }
      >
        {edit && (
          <div className="routine-form">
            <label className="field">
              <span className="field-label">Name</span>
              <input
                type="text"
                value={edit.name}
                placeholder="e.g. Push day"
                autoCapitalize="words"
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
            </label>

            <p className="field-label" id="routine-ex-label">
              Exercises and sets
            </p>
            {edit.items.length > 0 && (
              <ol className="routine-items" aria-labelledby="routine-ex-label">
                {edit.items.map((it, i) => (
                  <li key={it.exerciseId} className="routine-item">
                    <input
                      type="text"
                      className="routine-item-name"
                      aria-label={`Exercise ${i + 1} name`}
                      placeholder="e.g. Bench press"
                      value={it.name}
                      onChange={(e) => setItems((items) => items.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                    />
                    <div className="routine-item-controls">
                      <CountStepper
                        label={`sets of ${it.name}`}
                        value={it.sets}
                        min={1}
                        max={20}
                        suffix="sets"
                        onChange={(n) => setItems((items) => items.map((x, j) => (j === i ? { ...x, sets: n ?? 1 } : x)))}
                      />
                      <button type="button" className="icon-btn" aria-label={`Move ${it.name} up`} disabled={i === 0} onClick={() => move(i, -1)}>
                        <Icon name="up" />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Move ${it.name} down`}
                        disabled={i === edit.items.length - 1}
                        onClick={() => move(i, 1)}
                      >
                        <Icon name="down" />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn-danger"
                        aria-label={`Remove ${it.name}`}
                        onClick={() => setItems((items) => items.filter((_, j) => j !== i))}
                      >
                        <Icon name="trash" />
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            <ExerciseInput
              exercises={data.exercises}
              exclude={edit.items.map((i) => i.exerciseId)}
              onPick={(e) => setItems((items) => [...items, { exerciseId: e.id, name: e.name, sets: e.defaultSets, isNew: false }])}
              onCreate={(name) => setItems((items) => [...items, { exerciseId: uid(), name, sets: 3, isNew: true }])}
            />
            <p className="hint">Renaming an exercise renames it everywhere, and its history and graphs stay with it.</p>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
          </div>
        )}
      </Sheet>

      <ConfirmSheet
        open={pendingDelete != null}
        title={`Delete ${pendingDelete?.name ?? 'workout'}?`}
        message="Only the plan is deleted. Workouts you've already saved stay in History."
        confirmLabel="Delete plan"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          const id = pendingDelete?.id
          setPendingDelete(null)
          if (id) update((d) => deleteRoutine(d, id))
        }}
      />
    </div>
  )
}
