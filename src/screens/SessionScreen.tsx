import { useState } from 'react'
import { navigate } from '../lib/nav'
import { useStore } from '../lib/store'
import { deleteSession, hasDoneSets, upsertSession } from '../lib/actions'
import { formatLong, formatMonth } from '../lib/dates'
import type { Session } from '../lib/types'
import { SessionEditor, SetProgress } from '../components/SessionEditor'
import { ConfirmSheet } from '../components/ConfirmSheet'
import { Icon } from '../components/Icon'

/** View and edit a saved session. Changes apply when you press Save changes. */
export function SessionScreen({ id }: { id: string }) {
  const { data, update } = useStore()
  const saved = data.sessions.find((s) => s.id === id)
  const [draft, setDraft] = useState<Session | null>(saved ?? null)
  const [confirm, setConfirm] = useState<'delete' | 'leave' | null>(null)

  if (!saved || !draft) {
    return (
      <div className="screen">
        <div className="detail-bar">
          <a className="float-btn" href="#/history" aria-label="Back to History">
            <Icon name="chevronLeft" />
          </a>
        </div>
        <div className="empty">
          <p className="empty-title">This workout no longer exists</p>
          <p>It may have been deleted.</p>
        </div>
      </div>
    )
  }

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved)
  const canSave = hasDoneSets(draft)

  return (
    <div className="screen screen-session">
      <div className="detail-bar">
        <a
          className="float-btn"
          href="#/history"
          aria-label="Back to History"
          onClick={(e) => {
            if (dirty) {
              e.preventDefault()
              setConfirm('leave')
            }
          }}
        >
          <Icon name="chevronLeft" />
        </a>
        <div className="float-group">
          <button type="button" className="icon-btn icon-btn-danger" aria-label="Delete workout" onClick={() => setConfirm('delete')}>
            <Icon name="trash" />
          </button>
        </div>
      </div>
      <header className="screen-head detail-head">
        <p className="context">
          <Icon name="history" size={18} />
          History <span aria-hidden="true">/</span> {formatMonth(saved.date)}
        </p>
        <h1>{draft.name}</h1>
        <div className="chips">
          <label className="chip chip-date">
            <span className="visually-hidden">Workout date</span>
            <input type="date" value={draft.date} max="9999-12-31" onChange={(e) => e.target.value && setDraft({ ...draft, date: e.target.value })} />
            <span aria-hidden="true">
              <Icon name="calendar" />
              {formatLong(draft.date)}
            </span>
          </label>
          <SetProgress session={draft} />
        </div>
      </header>

      <SessionEditor session={draft} onChange={setDraft} />

      <div className="save-bar">
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!dirty || !canSave}
          onClick={() => {
            update((d) => upsertSession(d, draft))
            navigate('history')
          }}
        >
          {dirty && <Icon name="check" size={22} />}
          {dirty ? 'Save changes' : 'No changes'}
        </button>
        {dirty && !canSave && <p className="save-hint">A saved workout needs at least one set with reps.</p>}
      </div>

      <ConfirmSheet
        open={confirm === 'delete'}
        title="Delete this workout?"
        message={`${saved.name} on ${formatLong(saved.date)} will be removed from History and your graphs.`}
        confirmLabel="Delete workout"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setConfirm(null)
          update((d) => deleteSession(d, id))
          navigate('history')
        }}
      />
      <ConfirmSheet
        open={confirm === 'leave'}
        title="Discard your changes?"
        message="Your edits to this workout haven't been saved."
        confirmLabel="Discard changes"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setConfirm(null)
          navigate('history')
        }}
      />
    </div>
  )
}
