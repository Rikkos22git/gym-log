import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Icon, type IconName } from './components/Icon'
import { useStore } from './lib/store'
import { Spring, type SpringConfig } from './lib/spring'
import { TodayScreen } from './screens/TodayScreen'
import { HistoryScreen } from './screens/HistoryScreen'
import { SessionScreen } from './screens/SessionScreen'
import { WorkoutsScreen } from './screens/WorkoutsScreen'
import { SettingsScreen } from './screens/SettingsScreen'

const ProgressScreen = lazy(() => import('./screens/ProgressScreen').then((m) => ({ default: m.ProgressScreen })))

export type Tab = 'today' | 'history' | 'progress' | 'workouts' | 'settings'

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'today', label: 'Today', icon: 'today' },
  { id: 'history', label: 'History', icon: 'history' },
  { id: 'progress', label: 'Progress', icon: 'progress' },
  { id: 'workouts', label: 'Workouts', icon: 'workouts' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
]

/** The active-tab pill glides to the tapped tab; no overshoot, since a tap carries no momentum. */
const SPRING_TAB: SpringConfig = { damping: 1, response: 0.32 }

function readHash(): string[] {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  return parts.length ? parts : ['today']
}

export default function App() {
  const [route, setRoute] = useState(readHash)
  const { saved } = useStore()

  useEffect(() => {
    const onHash = () => {
      setRoute(readHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const tab = (TABS.some((t) => t.id === route[0]) ? route[0] : 'today') as Tab
  const tabIndex = TABS.findIndex((t) => t.id === tab)
  const trackRef = useRef<HTMLDivElement>(null)
  const pill = useRef<Spring | null>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    if (!pill.current) {
      pill.current = new Spring(tabIndex, (v) => track.style.setProperty('--i', String(v)))
      pill.current.set(tabIndex)
    } else pill.current.to(tabIndex, SPRING_TAB)
  }, [tabIndex])
  useEffect(() => () => pill.current?.stop(), [])
  const sessionId = tab === 'history' ? route[1] : undefined

  let screen
  if (tab === 'history' && sessionId) screen = <SessionScreen id={sessionId} />
  else if (tab === 'history') screen = <HistoryScreen />
  else if (tab === 'progress') screen = <ProgressScreen initialExerciseId={route[1]} />
  else if (tab === 'workouts') screen = <WorkoutsScreen />
  else if (tab === 'settings') screen = <SettingsScreen />
  else screen = <TodayScreen />

  return (
    <div className="app">
      <nav className="nav" aria-label="Sections">
        <p className="nav-brand">Gym Log</p>
        <div className="nav-track" ref={trackRef}>
          <span className="nav-pill" aria-hidden="true" />
          <ul>
            {TABS.map((t) => (
              <li key={t.id}>
                <a href={`#/${t.id}`} className="nav-item" aria-current={t.id === tab ? 'page' : undefined}>
                  <Icon name={t.icon} fill />
                  <span>{t.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <main className="main" key={route.join('/')}>
        {!saved && (
          <p className="banner banner-error" role="alert">
            Your browser didn't allow saving. Recent changes may be lost if you close this page. Export a backup from Settings.
          </p>
        )}
        <Suspense
          fallback={
            <div className="screen screen-wide">
              <header className="screen-head">
                <h1>Progress</h1>
              </header>
            </div>
          }
        >
          {screen}
        </Suspense>
      </main>
    </div>
  )
}
