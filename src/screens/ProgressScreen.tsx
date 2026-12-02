import { useMemo, useState } from 'react'
import { Icon } from '../components/Icon'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useStore } from '../lib/store'
import { loggedExerciseIds, progressSeries, type ProgressPoint } from '../lib/stats'
import { formatShort, formatLong } from '../lib/dates'
import { formatVolume, formatWeight, toDisplay } from '../lib/units'
import type { Unit } from '../lib/types'

export function ProgressScreen({ initialExerciseId }: { initialExerciseId?: string }) {
  const { data } = useStore()
  const unit = data.settings.unit
  const logged = useMemo(() => loggedExerciseIds(data.sessions), [data.sessions])
  const options = data.exercises.filter((e) => logged.has(e.id)).sort((a, b) => a.name.localeCompare(b.name))
  const [picked, setPicked] = useState<string | undefined>(initialExerciseId)
  const exerciseId = options.some((o) => o.id === picked) ? picked : options[0]?.id
  const points = useMemo(() => (exerciseId ? progressSeries(data.sessions, exerciseId) : []), [data.sessions, exerciseId])
  const name = options.find((o) => o.id === exerciseId)?.name ?? ''

  return (
    <div className="screen screen-wide">
      <header className="screen-head">
        <h1>Progress</h1>
      </header>

      {options.length === 0 ? (
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">
            <Icon name="progress" />
          </span>
          <p className="empty-title">Your graphs start with your first saved workout</p>
          <p>Log and save a workout, then come back. After two sessions of the same exercise you'll see the trend.</p>
          <a className="btn btn-secondary" href="#/today">
            <Icon name="today" size={20} />
            Go to Today
          </a>
        </div>
      ) : (
        <>
          <label className="field">
            <span className="field-label">Exercise</span>
            <span className="select">
              <select value={exerciseId} onChange={(e) => setPicked(e.target.value)}>
                {options.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </span>
          </label>

          {points.length < 2 ? (
            <div className="empty">
              <span className="empty-icon" aria-hidden="true">
                <Icon name="trendUp" />
              </span>
              <p className="empty-title">One session so far</p>
              <p>
                {points[0]
                  ? `On ${formatLong(points[0].date)} your heaviest ${name.toLowerCase()} set was ${formatWeight(points[0].heaviestKg, unit)}. `
                  : ''}
                Save one more session with {name} and the graphs appear here.
              </p>
            </div>
          ) : (
            <div className="charts">
              <ChartCard
                title="Heaviest weight"
                sub="Top set each session"
                points={points}
                unit={unit}
                pick={(p) => p.heaviestKg}
                format={(kg) => formatWeight(kg, unit)}
                seriesClass="series-a"
              />
              <ChartCard
                title="Total volume"
                sub="Reps × weight, all sets"
                points={points}
                unit={unit}
                pick={(p) => p.volumeKg}
                format={(kg) => formatVolume(kg, unit)}
                seriesClass="series-b"
              />
            </div>
          )}
        </>
      )}
    </div>
  )
}

function ChartCard({
  title,
  sub,
  points,
  unit,
  pick,
  format,
  seriesClass,
}: {
  title: string
  sub: string
  points: ProgressPoint[]
  unit: Unit
  pick: (p: ProgressPoint) => number
  format: (kg: number) => string
  seriesClass: string
}) {
  const rows = points.map((p) => ({ date: p.date, kg: pick(p), value: toDisplay(pick(p), unit) }))
  const latest = rows.at(-1)!
  const best = rows.reduce((a, b) => (b.value > a.value ? b : a))
  const first = rows[0]
  const change = latest.value - first.value
  const [showTable, setShowTable] = useState(false)
  const ticks = niceTicks(Math.min(...rows.map((r) => r.value)), Math.max(...rows.map((r) => r.value)))

  return (
    <section className={`chart ${seriesClass}`} aria-label={`${title} over time`}>
      <header className="chart-head">
        <div>
          <h2 className="chart-title">{title}</h2>
          <p className="chart-sub">{sub}</p>
        </div>
        <div className="chart-figure">
          <span className="chart-value">{format(latest.kg)}</span>
          <span className={`chart-delta${change > 0 ? ' is-up' : ''}`}>
            {change > 0 && <Icon name="trendUp" size={16} />}
            {change === 0 ? 'Same as first session' : `${change > 0 ? '+' : '−'}${format(Math.abs(latest.kg - first.kg))} since ${formatShort(first.date)}`}
          </span>
        </div>
      </header>
      <div className="chart-plot" aria-hidden="true">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={rows} margin={{ top: 12, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis
              dataKey="date"
              tickFormatter={formatShort}
              tick={{ fill: 'var(--text-3)', fontSize: 12 }}
              axisLine={{ stroke: 'var(--chart-axis)' }}
              tickLine={false}
              minTickGap={24}
              tickMargin={8}
            />
            <YAxis
              width={48}
              tick={{ fill: 'var(--text-3)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              domain={[ticks[0], ticks[ticks.length - 1]]}
              ticks={ticks}
              tickFormatter={(v: number) => new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }).format(v)}
            />
            <Tooltip
              cursor={{ stroke: 'var(--chart-axis)', strokeWidth: 1 }}
              content={({ active, payload }) => {
                const row = active ? (payload?.[0]?.payload as (typeof rows)[number] | undefined) : undefined
                if (!row) return null
                return (
                  <div className="chart-tip">
                    <span className="chart-tip-date">{formatShort(row.date)}</span>
                    <span className="chart-tip-value">{format(row.kg)}</span>
                    {row === best && <span className="chart-tip-best">Best</span>}
                  </div>
                )
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--series)"
              strokeWidth={2}
              dot={{ r: 4, fill: 'var(--series)', stroke: 'var(--surface)', strokeWidth: 2 }}
              activeDot={{ r: 6, fill: 'var(--series)', stroke: 'var(--surface)', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <button type="button" className="btn-text chart-toggle" aria-expanded={showTable} onClick={() => setShowTable((s) => !s)}>
        {showTable ? 'Hide numbers' : 'Show numbers'}
      </button>
      {showTable && (
        <table className="chart-table">
          <caption className="visually-hidden">{title} per session</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">{title}</th>
            </tr>
          </thead>
          <tbody>
            {[...rows].reverse().map((r, i) => (
              <tr key={i}>
                <td>{formatLong(r.date)}</td>
                <td>{format(r.kg)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="visually-hidden">
        {title}: {rows.map((r) => `${formatShort(r.date)} ${format(r.kg)}`).join('; ')}. Best {format(best.kg)} on {formatLong(best.date)}.
      </p>
    </section>
  )
}

/** About four round-numbered ticks that bracket the data (1, 2, 2.5 or 5 × 10^n steps). */
function niceTicks(min: number, max: number): number[] {
  const span = max - min || Math.max(Math.abs(max) * 0.2, 1)
  const raw = span / 3
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag
  const lo = Math.max(0, Math.floor((min - (max === min ? span / 2 : 0)) / step) * step)
  const hi = Math.ceil((max + (max === min ? span / 2 : 0)) / step) * step
  const out: number[] = []
  for (let v = lo; v <= hi + step / 2; v += step) out.push(Math.round(v * 1000) / 1000)
  return out
}
