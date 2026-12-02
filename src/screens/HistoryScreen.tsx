import { useState } from 'react'
import { useStore } from '../lib/store'
import { deleteSession } from '../lib/actions'
import { dayOfMonth, formatLong, formatMonth, formatWeekday, todayISO } from '../lib/dates'
import { doneSets } from '../lib/stats'
import { formatVolume } from '../lib/units'
import type { Session } from '../lib/types'
import { SwipeRow } from '../components/SwipeRow'
import { ConfirmSheet } from '../components/ConfirmSheet'
import { Icon } from '../components/Icon'

export function HistoryScreen() {
  const { data, update } = useStore()
  const [pendingDelete, setPendingDelete] = useState<Session | null>(null)
  const unit = data.settings.unit

  const sorted = [...data.sessions].sort((a, b) => (a.date === b.date ? b.updatedAt - a.updatedAt : a.date < b.date ? 1 : -1))
  const months: { label: string; items: Session[] }[] = []
  for (const s of sorted) {
    const label = formatMonth(s.date)
    const last = months.at(-1)
    if (last?.label === label) last.items.push(s)
    else months.push({ label, items: [s] })
  }

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>History</h1>
        {sorted.length > 0 && (
          <p className="screen-sub">
            {sorted.length} {sorted.length === 1 ? 'workout' : 'workouts'} saved
          </p>
        )}
      </header>

      {sorted.length === 0 ? (
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">
            <Icon name="history" />
          </span>
          <p className="empty-title">No saved workouts yet</p>
          <p>When you press Save workout on Today, the session lands here. Tap one to view or edit it.</p>
          <a className="btn btn-secondary" href="#/today">
            <Icon name="today" size={20} />
            Go to Today
          </a>
        </div>
      ) : (
        months.map((m) => (
          <section key={m.label} className="group" aria-label={m.label}>
            <h2 className="group-title">{m.label}</h2>
            <div className="history-month">
            <StampCard sessions={m.items} />
            <ul className="list">
              {m.items.map((s) => {
                const sets = s.exercises.flatMap(doneSets)
                const volume = sets.reduce((sum, x) => sum + x.reps * x.weightKg, 0)
                const names = s.exercises.map((e) => data.exercises.find((x) => x.id === e.exerciseId)?.name ?? 'Deleted exercise')
                return (
                  <li key={s.id}>
                    <SwipeRow label={`${s.name}, ${formatLong(s.date)}`} onDelete={() => setPendingDelete(s)}>
                      <a className="list-row history-row" href={`#/history/${s.id}`}>
                        <span className="day" aria-hidden="true">
                          <span className="day-num">{dayOfMonth(s.date)}</span>
                          <span className="day-week">{formatWeekday(s.date)}</span>
                        </span>
                        <span className="list-main">
                          <span className="list-title">
                            <span className="visually-hidden">{formatLong(s.date)}: </span>
                            {s.name}
                          </span>
                          <span className="list-sub">{names.join(', ')}</span>
                          <span className="list-meta">
                            {sets.length} {sets.length === 1 ? 'set' : 'sets'} · {formatVolume(volume, unit)} volume
                          </span>
                        </span>
                        <Icon name="chevronRight" className="list-chevron" />
                      </a>
                    </SwipeRow>
                  </li>
                )
              })}
            </ul>
            </div>
          </section>
        ))
      )}

      <ConfirmSheet
        open={pendingDelete != null}
        title="Delete this workout?"
        message={pendingDelete ? `${pendingDelete.name} on ${formatLong(pendingDelete.date)} will be removed from History and your graphs.` : undefined}
        confirmLabel="Delete workout"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          const id = pendingDelete?.id
          setPendingDelete(null)
          if (id) update((d) => deleteSession(d, id))
        }}
      />
    </div>
  )
}

const DOW = (() => {
  const f = new Intl.DateTimeFormat(undefined, { weekday: 'narrow' })
  // 2024-01-01 was a Monday.
  return Array.from({ length: 7 }, (_, i) => f.format(new Date(2024, 0, 1 + i)))
})()

/** The month as a calendar: every trained day is a filled circle that opens that workout. */
function StampCard({ sessions }: { sessions: Session[] }) {
  const [y, m] = sessions[0].date.split('-').map(Number)
  const days = new Date(y, m, 0).getDate()
  const lead = (new Date(y, m - 1, 1).getDay() + 6) % 7
  const byDay = new Map<number, Session>()
  for (const s of [...sessions].reverse()) byDay.set(dayOfMonth(s.date), s)
  const today = todayISO()
  const iso = (d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  return (
    <div className="stamp-card" aria-label={`${sessions.length} training days in ${formatMonth(sessions[0].date)}`} role="group">
      {DOW.map((d, i) => (
        <span key={i} className="stamp-dow" aria-hidden="true">
          {d}
        </span>
      ))}
      {Array.from({ length: lead }, (_, i) => (
        <span key={`lead-${i}`} aria-hidden="true" />
      ))}
      {Array.from({ length: days }, (_, i) => {
        const day = i + 1
        const s = byDay.get(day)
        if (s)
          return (
            <a key={day} className="stamp" href={`#/history/${s.id}`} aria-label={`${s.name}, ${formatLong(s.date)}`}>
              <span className="stamp-seal">{day}</span>
            </a>
          )
        return (
          <span key={day} className={`stamp${iso(day) === today ? ' stamp-today' : ''}`} aria-hidden="true">
            {day}
          </span>
        )
      })}
    </div>
  )
}
