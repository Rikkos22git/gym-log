import { useEffect, useRef, useState, type RefObject } from 'react'
import type { Exercise, LoggedSet, Session, SessionExercise, StoreData, Unit } from '../lib/types'
import { useStore } from '../lib/store'
import { addExercise, newSessionExercise, uid } from '../lib/actions'
import { describeSets, doneSets, lastTime } from '../lib/stats'
import { formatNumber } from '../lib/units'
import { Spring, SPRING_FLICK } from '../lib/spring'
import { ExerciseInput } from './ExerciseInput'
import { CountStepper, WeightStepper, selectOnFocus } from './Fields'
import { Icon } from './Icon'
import { Sheet } from './Sheet'
import { SwipeRow } from './SwipeRow'

/** Edits one session's exercises and sets. Used for Today's draft and for saved sessions. */
export function SessionEditor({ session, onChange }: { session: Session; onChange: (s: Session) => void }) {
  const { data, update } = useStore()
  const [detailId, setDetailId] = useState<string | null>(null)
  const initialExerciseIds = useRef(new Set(session.exercises.map((e) => e.id)))
  const unit = data.settings.unit

  const setExercise = (id: string, fn: (e: SessionExercise) => SessionExercise) =>
    onChange({ ...session, exercises: session.exercises.map((e) => (e.id === id ? fn(e) : e)), updatedAt: Date.now() })

  const appendExercise = (exercise: Exercise, snapshot: StoreData) =>
    onChange({ ...session, exercises: [...session.exercises, newSessionExercise(snapshot, exercise, session)], updatedAt: Date.now() })

  const removeExercise = (id: string) => {
    setDetailId(null)
    onChange({ ...session, exercises: session.exercises.filter((e) => e.id !== id), updatedAt: Date.now() })
  }

  const detail = session.exercises.find((e) => e.id === detailId) ?? null

  return (
    <div className="session">
      {session.exercises.length === 0 && (
        <p className="session-empty">Add the first exercise. Names you've used before are suggested as you type.</p>
      )}
      {session.exercises.map((ex, i) => (
        <ExerciseBlock
          key={ex.id}
          index={i}
          count={session.exercises.length}
          animateIn={!initialExerciseIds.current.has(ex.id)}
          entry={ex}
          exercise={data.exercises.find((e) => e.id === ex.exerciseId)}
          data={data}
          session={session}
          unit={unit}
          onChange={(fn) => setExercise(ex.id, fn)}
          onDetails={() => setDetailId(ex.id)}
        />
      ))}

      <div className="session-add">
        <ExerciseInput
          exercises={data.exercises}
          exclude={session.exercises.map((e) => e.exerciseId)}
          onPick={(exercise) => appendExercise(exercise, data)}
          onCreate={(name) => {
            const exercise: Exercise = { id: uid(), name, defaultSets: 3 }
            update((d) => addExercise(d, exercise))
            appendExercise(exercise, data)
          }}
        />
      </div>

      <Sheet
        open={detail != null}
        onClose={() => setDetailId(null)}
        title={detail ? (data.exercises.find((e) => e.id === detail.exerciseId)?.name ?? 'Exercise') : 'Exercise'}
        trailing={
          <button type="button" className="btn-text btn-text-strong" onClick={() => setDetailId(null)}>
            Done
          </button>
        }
      >
        {detail && (
          <SetDetails
            entry={detail}
            lastReps={(() => {
              const prev = lastTime(data.sessions, detail.exerciseId, session)
              return prev ? doneSets(prev.exercise).map((s) => s.reps) : []
            })()}
            unit={unit}
            onChange={(fn) => setExercise(detail.id, fn)}
            onRemove={() => removeExercise(detail.id)}
          />
        )}
      </Sheet>
    </div>
  )
}

function ExerciseBlock({
  index,
  count,
  animateIn,
  entry,
  exercise,
  data,
  session,
  unit,
  onChange,
  onDetails,
}: {
  index: number
  count: number
  animateIn: boolean
  entry: SessionExercise
  exercise: Exercise | undefined
  data: StoreData
  session: Session
  unit: Unit
  onChange: (fn: (e: SessionExercise) => SessionExercise) => void
  onDetails: () => void
}) {
  const prev = lastTime(data.sessions, entry.exerciseId, session)
  const prevSets = prev ? doneSets(prev.exercise) : []
  const name = exercise?.name ?? 'Deleted exercise'
  const setReps = (setId: string, reps: number | null) =>
    onChange((e) => ({ ...e, sets: e.sets.map((s) => (s.id === setId ? { ...s, reps } : s)) }))
  const addSet = () => onChange((e) => ({ ...e, sets: [...e.sets, { id: uid(), reps: null, weightKg: null }] }))
  const done = entry.sets.filter((s) => s.reps != null && s.reps > 0).length
  const initialIds = useRef(new Set(entry.sets.map((s) => s.id)))
  const ref = useRef<HTMLElement>(null)
  // An exercise added during the session rises into place.
  useSpringIn(ref, animateIn, (el, v) => {
    el.style.transform = `translateY(${(1 - v) * 16}px)`
    el.style.opacity = String(Math.min(1, v / 0.5))
  })

  return (
    <section ref={ref} className="ex" aria-labelledby={`ex-${entry.id}`}>
      <header className="ex-head">
        <h2 id={`ex-${entry.id}`} className="ex-name">
          {name}
        </h2>
        <span className="ex-count" aria-label={`${done} of ${entry.sets.length} sets done, exercise ${index + 1} of ${count}`}>
          {done}/{entry.sets.length}
        </span>
        <button type="button" className="icon-btn" aria-label={`Edit sets for ${name}`} onClick={onDetails}>
          <Icon name="more" />
        </button>
      </header>
      <p className="ex-last">
        <Icon name="history" size={18} />
        <span>
          {prev ? (
            <>
              Last time <strong>{describeSets(prevSets, unit)}</strong>
            </>
          ) : (
            'First time logging this'
          )}
        </span>
      </p>

      <div className="ex-row">
        <span className="ex-label" aria-hidden="true">
          Weight
        </span>
        <WeightStepper
          label={`${name} weight`}
          valueKg={entry.weightKg}
          unit={unit}
          onChange={(kg) => onChange((e) => ({ ...e, weightKg: kg }))}
        />
      </div>

      <div className="ex-row ex-row-sets">
        <span className="ex-label" aria-hidden="true">
          Reps
        </span>
        <div className="cells">
          {entry.sets.map((s, i) => (
            <RepsCell
              key={s.id}
              set={s}
              index={i}
              exerciseName={name}
              animateIn={!initialIds.current.has(s.id)}
              ghost={prevSets[i]?.reps ?? prevSets.at(-1)?.reps ?? null}
              overrideLabel={s.weightKg != null ? formatNumber(s.weightKg, unit) : null}
              onChange={(reps) => setReps(s.id, reps)}
            />
          ))}
          <button type="button" className="cell-add" onClick={addSet} aria-label={`Add a set to ${name}`}>
            <Icon name="plus" size={20} />
            <span>Set</span>
          </button>
        </div>
      </div>
    </section>
  )
}

/** Springs an element in from its first frame (progress 0 → 1). Instant under reduced motion. */
function useSpringIn(ref: RefObject<HTMLElement | null>, enabled: boolean, apply: (el: HTMLElement, progress: number) => void) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const s = new Spring(0, (v) => apply(el, v / 100))
    s.to(100, SPRING_FLICK, 0, () => {
      el.style.transform = ''
      el.style.opacity = ''
    })
    return () => s.stop()
  }, [])
}

function RepsCell({
  set,
  index,
  exerciseName,
  animateIn,
  ghost,
  overrideLabel,
  onChange,
}: {
  animateIn: boolean
  set: LoggedSet
  index: number
  exerciseName: string
  ghost: number | null
  overrideLabel: string | null
  onChange: (reps: number | null) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isDone = set.reps != null && set.reps > 0

  // A set added during the session springs in; sets present on first render don't.
  useSpringIn(ref, animateIn, (el, v) => {
    el.style.transform = `scale(${0.6 + 0.4 * v})`
    el.style.opacity = String(Math.min(1, v / 0.6))
  })

  return (
    <div ref={ref} className={`cell${isDone ? ' is-done' : ''}`}>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="off"
        enterKeyHint="next"
        aria-label={`${exerciseName}, set ${index + 1} reps${ghost != null ? `, last time ${ghost}` : ''}`}
        placeholder={ghost != null ? String(ghost) : '–'}
        value={set.reps == null ? '' : String(set.reps)}
        // Last time's reps stay a hint only: nothing is saved until a digit is typed.
        onFocus={(e) => selectOnFocus(e.currentTarget)}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, '').slice(0, 3)
          onChange(digits === '' ? null : Number(digits))
        }}
      />
      <span className="cell-mark" aria-hidden="true">
        {index + 1}
      </span>
      {overrideLabel && (
        <span className="cell-weight" aria-hidden="true">
          {overrideLabel}
        </span>
      )}
    </div>
  )
}

function SetDetails({
  entry,
  lastReps,
  unit,
  onChange,
  onRemove,
}: {
  entry: SessionExercise
  lastReps: number[]
  unit: Unit
  onChange: (fn: (e: SessionExercise) => SessionExercise) => void
  onRemove: () => void
}) {
  const patchSet = (id: string, patch: Partial<LoggedSet>) =>
    onChange((e) => ({ ...e, sets: e.sets.map((s) => (s.id === id ? { ...s, ...patch } : s)) }))
  const deleteSet = (id: string) => onChange((e) => ({ ...e, sets: e.sets.filter((s) => s.id !== id) }))

  return (
    <div className="set-details">
      <p className="hint">Leave a set's weight empty to use the exercise weight. Swipe a set left to delete it.</p>
      <ol className="set-list">
        {entry.sets.map((s, i) => (
          <li key={s.id}>
            <SwipeRow label={`set ${i + 1}`} onDelete={() => deleteSet(s.id)}>
              <div className="set-line">
                <span className="set-num">Set {i + 1}</span>
                <CountStepper
                  label={`set ${i + 1} reps`}
                  value={s.reps}
                  placeholder={lastReps[i] ?? lastReps.at(-1) ?? null}
                  onChange={(reps) => patchSet(s.id, { reps: reps === 0 ? null : reps })}
                  suffix="reps"
                />
                <WeightStepper
                  compact
                  label={`set ${i + 1} weight`}
                  valueKg={s.weightKg}
                  placeholderKg={entry.weightKg}
                  unit={unit}
                  onChange={(weightKg) => patchSet(s.id, { weightKg })}
                />
                <button type="button" className="icon-btn icon-btn-danger" aria-label={`Delete set ${i + 1}`} onClick={() => deleteSet(s.id)}>
                  <Icon name="trash" />
                </button>
              </div>
            </SwipeRow>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="btn btn-secondary btn-block"
        onClick={() => onChange((e) => ({ ...e, sets: [...e.sets, { id: uid(), reps: null, weightKg: null }] }))}
      >
        <Icon name="plus" size={20} /> Add set
      </button>
      <button type="button" className="btn btn-destructive-text btn-block" onClick={onRemove}>
        Remove exercise from this workout
      </button>
    </div>
  )
}

/** "5 of 9 sets done" as a status chip under the title; green once every set is done. */
export function SetProgress({ session }: { session: Session }) {
  const total = session.exercises.reduce((n, e) => n + e.sets.length, 0)
  const done = session.exercises.reduce((n, e) => n + e.sets.filter((s) => s.reps != null && s.reps > 0).length, 0)
  if (total === 0) return null
  const all = done === total
  return (
    <span className={`chip${all ? ' chip-done' : ''}`}>
      <Icon name="checkCircle" />
      {all ? `All ${total} sets done` : `${done} of ${total} sets done`}
    </span>
  )
}
