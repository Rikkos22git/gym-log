import { useState } from 'react'
import { useStore } from '../lib/store'
import { hasDoneSets, saveDraft, startSession } from '../lib/actions'
import { formatLong, todayISO } from '../lib/dates'
import { SessionEditor, SetProgress } from '../components/SessionEditor'
import { ConfirmSheet } from '../components/ConfirmSheet'
import { Icon } from '../components/Icon'

export function TodayScreen() {
  const { data, update } = useStore()
  const draft = data.draft
  const [confirmDiscard, setConfirmDiscard] = useState(false)
  const [justSaved, setJustSaved] = useState<string | null>(null)

  if (!draft) {
    return (
      <div className="screen">
        <header className="screen-head">
          <h1>Today</h1>
          <p className="screen-sub">{formatLong(todayISO())}</p>
        </header>
        {justSaved && (
          <p className="banner" role="status">
            {justSaved} saved. <a href="#/history">See it in History</a>
          </p>
        )}
        {data.routines.length > 0 ? (
          <ul className="list list-icons" aria-label="Start a workout">
            {data.routines.map((r) => {
              const names = r.exerciseIds.map((id) => data.exercises.find((e) => e.id === id)?.name).filter(Boolean)
              return (
                <li key={r.id}>
                  <button type="button" className="list-row list-row-button" onClick={() => update((d) => startSession(d, r))}>
                    <Icon name="workouts" className="list-icon" />
                    <span className="list-main">
                      <span className="list-title">{r.name}</span>
                      <span className="list-sub">{names.length ? names.join(', ') : 'No exercises yet'}</span>
                    </span>
                    <span className="list-trail start-pill">
                      <Icon name="play" size={18} /> Start
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className="empty">
            <span className="empty-icon" aria-hidden="true">
              <Icon name="workouts" />
            </span>
            <p className="empty-title">Plan once, then just fill in numbers</p>
            <p>
              Create a workout like <em>Push day</em> with its exercises and set counts, and it starts here with one tap.
            </p>
            <a className="btn btn-secondary" href="#/workouts">
              <Icon name="plus" size={20} />
              Create a workout
            </a>
          </div>
        )}
        <button type="button" className="btn btn-quiet btn-block" onClick={() => update((d) => startSession(d, null))}>
          <Icon name="plus" size={20} />
          Start an empty workout
        </button>
      </div>
    )
  }

  const canSave = hasDoneSets(draft)
  return (
    <div className="screen screen-session">
      <header className="screen-head session-head">
        <div className="session-title">
          <h1>{draft.name}</h1>
          <div className="chips">
            <label className="chip chip-date">
              <span className="visually-hidden">Workout date</span>
              <input
                type="date"
                value={draft.date}
                max="9999-12-31"
                onChange={(e) => e.target.value && update((d) => ({ ...d, draft: d.draft && { ...d.draft, date: e.target.value } }))}
              />
              <span aria-hidden="true">
                <Icon name="calendar" />
                {formatLong(draft.date)}
              </span>
            </label>
            <SetProgress session={draft} />
          </div>
        </div>
        <button type="button" className="btn-text btn-text-danger" onClick={() => setConfirmDiscard(true)}>
          Discard
        </button>
      </header>

      <SessionEditor session={draft} onChange={(s) => update((d) => ({ ...d, draft: s }))} />

      <div className="save-bar">
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!canSave}
          onClick={() => {
            setJustSaved(draft.name)
            update(saveDraft)
            window.scrollTo(0, 0)
          }}
        >
          <Icon name="check" size={22} />
          Save workout
        </button>
        {!canSave && <p className="save-hint">Enter reps for at least one set to save.</p>}
      </div>

      <ConfirmSheet
        open={confirmDiscard}
        title="Discard this workout?"
        message="Everything you've logged in this session will be deleted. Saved workouts aren't affected."
        confirmLabel="Discard workout"
        onCancel={() => setConfirmDiscard(false)}
        onConfirm={() => {
          setConfirmDiscard(false)
          update((d) => ({ ...d, draft: null }))
        }}
      />
    </div>
  )
}
