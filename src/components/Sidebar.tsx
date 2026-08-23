import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useStore } from '../store/StoreContext'

export function Sidebar({
  open,
  onClose,
  activeId,
}: {
  open: boolean
  onClose: () => void
  activeId?: string
}) {
  const { data } = useStore()
  const [query, setQuery] = useState('')
  const [hideBanned, setHideBanned] = useState(false)

  const tournaments = useMemo(() => {
    const q = query.trim().toLowerCase()
    return data.tournaments.filter((t) => {
      if (!t.published) return false
      if (hideBanned && t.banned) return false
      if (!q) return true
      return (
        t.sidebarLabel.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.slug.toLowerCase().includes(q)
      )
    })
  }, [data.tournaments, query, hideBanned])

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-tools">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find club…"
          aria-label="Find club"
        />
        <label className="toolbar-check light">
          <input
            type="checkbox"
            checked={hideBanned}
            onChange={(e) => setHideBanned(e.target.checked)}
          />
          Hide banned clubs
        </label>
      </div>
      <nav>
        <ul>
          {tournaments.length === 0 ? (
            <li className="sidebar-empty">No clubs match.</li>
          ) : (
            tournaments.map((t) => (
              <li key={t.id}>
                <NavLink
                  to={`/result/${t.slug}`}
                  className={({ isActive }) =>
                    [
                      isActive || t.id === activeId ? 'active' : '',
                      t.banned ? 'banned-link' : '',
                    ]
                      .filter(Boolean)
                      .join(' ') || undefined
                  }
                  onClick={onClose}
                >
                  <span className="sidebar-label">{t.sidebarLabel}</span>
                  {t.banned ? <span className="sidebar-ban">Banned</span> : null}
                </NavLink>
              </li>
            ))
          )}
          <li>
            <NavLink to="/weather" onClick={onClose}>
              Weather
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
