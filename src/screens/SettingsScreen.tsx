import { useRef, useState } from 'react'
import { useStore } from '../lib/store'
import { exportData, parseData } from '../lib/storage'
import { todayISO } from '../lib/dates'
import type { StoreData, Unit } from '../lib/types'
import { ConfirmSheet } from '../components/ConfirmSheet'
import { Icon, type IconName } from '../components/Icon'

const UNITS: { id: Unit; label: string }[] = [
  { id: 'kg', label: 'Kilograms (kg)' },
  { id: 'lb', label: 'Pounds (lbs)' },
]

export function SettingsScreen() {
  const { data, update } = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<StoreData | null>(null)
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)

  const download = () => {
    const blob = new Blob([exportData(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `gym-log-backup-${todayISO()}.json`
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage({ kind: 'ok', text: 'Backup file created. Keep it somewhere safe, like iCloud Drive.' })
  }

  const pick = async (file: File | undefined) => {
    if (!file) return
    try {
      setPending(parseData(await file.text()))
      setMessage(null)
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof Error && err.message.includes('backup') ? err.message : 'That file could not be read as a backup.' })
    } finally {
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>Settings</h1>
      </header>

      <section className="group" aria-labelledby="unit-title">
        <h2 className="group-title" id="unit-title">
          Weight unit
        </h2>
        <div className="segmented" role="radiogroup" aria-labelledby="unit-title">
          {UNITS.map((u) => (
            <label key={u.id} className="segment">
              <input
                type="radio"
                name="unit"
                value={u.id}
                checked={data.settings.unit === u.id}
                onChange={() => update((d) => ({ ...d, settings: { ...d.settings, unit: u.id } }))}
              />
              <span>{u.label}</span>
            </label>
          ))}
        </div>
        <p className="hint">Changes every weight in the app. Your logged numbers are converted, never lost.</p>
      </section>

      <section className="group" aria-labelledby="backup-title">
        <h2 className="group-title" id="backup-title">
          Backup
        </h2>
        <p className="hint">
          Your workouts are stored only in this browser on this device. Export a backup now and then; import it to restore or to move to
          another device.
        </p>
        <ul className="list list-icons">
          <li>
            <button type="button" className="list-row list-row-action" onClick={download}>
              <Icon name="upload" className="list-icon" />
              <span className="list-main">
                <span className="list-title">Export backup</span>
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="list-row list-row-action" onClick={() => fileRef.current?.click()}>
              <Icon name="download" className="list-icon" />
              <span className="list-main">
                <span className="list-title">Import backup</span>
              </span>
            </button>
          </li>
        </ul>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => pick(e.target.files?.[0])} />
        {message && (
          <p className={message.kind === 'error' ? 'form-error' : 'banner'} role={message.kind === 'error' ? 'alert' : 'status'}>
            {message.text}
          </p>
        )}
      </section>

      <section className="group" aria-labelledby="data-title">
        <h2 className="group-title" id="data-title">
          On this device
        </h2>
        <ul className="list list-icons">
          {(
            [
              ['history', 'Saved workouts', data.sessions.length],
              ['list', 'Plans', data.routines.length],
              ['workouts', 'Exercises', data.exercises.length],
            ] as [IconName, string, number][]
          ).map(([icon, label, count]) => (
            <li key={label}>
              <div className="list-row list-row-static">
                <Icon name={icon} className="list-icon" />
                <span className="list-main">
                  <span className="list-title">{label}</span>
                </span>
                <span className="list-figure">{count}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ConfirmSheet
        open={pending != null}
        title="Replace everything with this backup?"
        message={
          pending
            ? `The backup has ${pending.sessions.length} workouts and ${pending.routines.length} plans. Everything currently in the app, including an unsaved session, will be replaced.`
            : undefined
        }
        confirmLabel="Replace with backup"
        onCancel={() => setPending(null)}
        onConfirm={() => {
          const next = pending
          setPending(null)
          if (next) {
            update(() => next)
            setMessage({ kind: 'ok', text: 'Backup restored.' })
          }
        }}
      />
    </div>
  )
}
