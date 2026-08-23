import { Link } from 'react-router-dom'
import { useStore } from '../../store/StoreContext'
import { useToast } from '../../components/Toast'

export function AdminDashboard() {
  const { data, resetData } = useStore()
  const { push } = useToast()
  const players = data.tournaments.reduce((n, t) => n + t.players.length, 0)
  const published = data.tournaments.filter((t) => t.published).length
  const bannedClubs = data.tournaments.filter((t) => t.banned).length
  const bannedPlayers = data.tournaments.reduce(
    (n, t) => n + t.players.filter((p) => p.banned).length,
    0,
  )

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>Dashboard</h1>
          <p>Manage the public Group Sajnada results website.</p>
        </div>
        <button
          type="button"
          className="btn danger"
          onClick={() => {
            if (confirm('Reset all demo data to the original seed?')) {
              resetData()
              push('Demo data reset', 'info')
            }
          }}
        >
          Reset demo data
        </button>
      </header>

      <div className="stat-grid">
        <article>
          <h3>{data.tournaments.length}</h3>
          <p>Tournaments</p>
        </article>
        <article>
          <h3>{published}</h3>
          <p>Published</p>
        </article>
        <article>
          <h3>{players}</h3>
          <p>Players</p>
        </article>
        <article>
          <h3>{bannedClubs + bannedPlayers}</h3>
          <p>Active bans</p>
        </article>
      </div>

      <section className="admin-card">
        <h2>Quick links</h2>
        <div className="quick-links">
          <Link to="/admin/tournaments">Edit tournaments & results</Link>
          <Link to="/admin/bans">Manage bans</Link>
          <Link to="/admin/banners">Update homepage banners</Link>
          <Link to="/admin/weather">Edit weather dashboard</Link>
          <Link to="/admin/settings">Site settings</Link>
          <Link to="/">Open public website</Link>
        </div>
      </section>
    </div>
  )
}
