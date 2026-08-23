import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../../store/StoreContext'
import { useToast } from '../../components/Toast'
import type { Tournament } from '../../data/seed'
import { uid } from '../../utils/time'

export function TournamentsPage() {
  const { data, saveTournament, deleteTournament, setHomeTournament } = useStore()
  const { push } = useToast()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'all' | 'published' | 'draft' | 'banned'>('all')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return data.tournaments.filter((t) => {
      if (status === 'published' && (!t.published || t.banned)) return false
      if (status === 'draft' && t.published) return false
      if (status === 'banned' && !t.banned) return false
      if (!q) return true
      return (
        t.title.toLowerCase().includes(q) ||
        t.sidebarLabel.toLowerCase().includes(q) ||
        t.slug.toLowerCase().includes(q)
      )
    })
  }, [data.tournaments, query, status])

  function createTournament() {
    const id = uid('t')
    const tournament: Tournament = {
      id,
      slug: id,
      title: 'New Pigeon Tournament',
      sidebarLabel: 'New Tournament',
      startTime: '05:30:00',
      raceDates: ['24.04.2026', '26.04.2026', '28.04.2026'],
      players: [],
      published: true,
      banned: false,
      banReason: '',
    }
    saveTournament(tournament)
    push('Tournament created')
  }

  function toggleBan(t: Tournament) {
    const banned = !t.banned
    saveTournament({
      ...t,
      banned,
      banReason: banned ? t.banReason || 'Club banned by admin' : '',
    })
    push(banned ? 'Club banned' : 'Club unbanned')
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>Tournaments</h1>
          <p>Create clubs, publish results, ban clubs, and set the homepage tournament.</p>
        </div>
        <button type="button" className="btn" onClick={createTournament}>
          + New tournament
        </button>
      </header>

      <div className="list-toolbar">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tournaments…"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
          aria-label="Filter status"
        >
          <option value="all">All</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="banned">Banned</option>
        </select>
        <span className="muted">{list.length} shown</span>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Players</th>
              <th>Status</th>
              <th>Home</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-row">
                  No tournaments match.
                </td>
              </tr>
            ) : (
              list.map((t) => (
                <tr key={t.id} className={t.banned ? 'row-banned' : undefined}>
                  <td>
                    <strong>{t.title}</strong>
                    <div className="muted">/{t.slug}</div>
                    {t.banned ? (
                      <div className="ban-tag">Banned{t.banReason ? `: ${t.banReason}` : ''}</div>
                    ) : null}
                  </td>
                  <td>{t.players.length}</td>
                  <td>
                    <span className={t.published ? 'badge ok' : 'badge'}>
                      {t.published ? 'Published' : 'Draft'}
                    </span>
                    {t.banned ? <span className="badge ban">Banned</span> : null}
                  </td>
                  <td>
                    {data.homeTournamentId === t.id ? (
                      <span className="badge ok">Home</span>
                    ) : (
                      <button
                        type="button"
                        className="btn ghost"
                        disabled={t.banned}
                        onClick={() => {
                          setHomeTournament(t.id)
                          push('Homepage tournament updated')
                        }}
                      >
                        Make home
                      </button>
                    )}
                  </td>
                  <td className="row-actions">
                    <Link to={`/admin/tournaments/${t.id}`}>Edit</Link>
                    <Link to={`/result/${t.slug}`} target="_blank" rel="noreferrer">
                      View
                    </Link>
                    <button type="button" className="link danger" onClick={() => toggleBan(t)}>
                      {t.banned ? 'Unban club' : 'Ban club'}
                    </button>
                    <button
                      type="button"
                      className="link danger"
                      onClick={() => {
                        if (confirm(`Delete ${t.sidebarLabel}?`)) {
                          deleteTournament(t.id)
                          push('Tournament deleted', 'info')
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
