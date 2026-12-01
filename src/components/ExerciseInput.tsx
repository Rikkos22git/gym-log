import { useId, useMemo, useState } from 'react'
import type { Exercise } from '../lib/types'
import { normalizeName } from '../lib/actions'
import { Icon } from './Icon'

/**
 * Type an exercise name; suggests exercises you've created before (combobox pattern).
 * Calls onPick with an existing exercise, or onCreate with a new name.
 */
export function ExerciseInput({
  exercises,
  exclude = [],
  onPick,
  onCreate,
  label = 'Add exercise',
}: {
  exercises: Exercise[]
  exclude?: string[]
  onPick: (exercise: Exercise) => void
  onCreate: (name: string) => void
  label?: string
}) {
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listId = useId()
  const inputId = useId()

  const query = normalizeName(text).toLowerCase()
  const matches = useMemo(() => {
    const pool = exercises.filter((e) => !exclude.includes(e.id))
    if (!query) return pool.slice().sort((a, b) => a.name.localeCompare(b.name)).slice(0, 8)
    return pool
      .filter((e) => e.name.toLowerCase().includes(query))
      .sort((a, b) => Number(!a.name.toLowerCase().startsWith(query)) - Number(!b.name.toLowerCase().startsWith(query)))
      .slice(0, 8)
  }, [exercises, exclude, query])
  const exact = exercises.find((e) => e.name.toLowerCase() === query)
  const showCreate = query.length > 0 && !exact
  const options: ({ kind: 'pick'; exercise: Exercise } | { kind: 'create'; name: string })[] = [
    ...matches.map((exercise) => ({ kind: 'pick' as const, exercise })),
    ...(showCreate ? [{ kind: 'create' as const, name: normalizeName(text) }] : []),
  ]

  const choose = (i: number) => {
    const o = options[i]
    if (!o) return
    if (o.kind === 'pick') onPick(o.exercise)
    else onCreate(o.name)
    setText('')
    setOpen(false)
    setActive(0)
  }

  return (
    <div className="combo">
      <label className="field-label" htmlFor={inputId}>
        {label}
      </label>
      <div className="combo-field">
        <Icon name="plus" className="combo-icon" />
        <input
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open && options.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && options[active] ? `${listId}-${active}` : undefined}
          placeholder="e.g. Bench press"
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="done"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setOpen(true)
            setActive(0)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setOpen(true)
              setActive((a) => Math.min(a + 1, options.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((a) => Math.max(a - 1, 0))
            } else if (e.key === 'Enter') {
              e.preventDefault()
              if (open && options[active]) choose(active)
              else if (exact) choose(options.findIndex((o) => o.kind === 'pick' && o.exercise.id === exact.id))
            } else if (e.key === 'Escape') {
              setOpen(false)
            }
          }}
        />
      </div>
      {open && options.length > 0 && (
        <ul className="combo-list" role="listbox" id={listId}>
          {options.map((o, i) => (
            <li
              key={o.kind === 'pick' ? o.exercise.id : 'create'}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className={i === active ? 'is-active' : undefined}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {o.kind === 'pick' ? (
                <>
                  <span>{o.exercise.name}</span>
                  <span className="combo-meta">{o.exercise.defaultSets} sets</span>
                </>
              ) : (
                <>
                  <span>
                    New exercise “<strong>{o.name}</strong>”
                  </span>
                  <span className="combo-meta">3 sets</span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
