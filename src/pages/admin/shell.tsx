import { useState, type FormEvent } from 'react'
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useStore } from '../../store/StoreContext'

export function AdminLogin() {
  const { isAdmin, login } = useStore()
  const navigate = useNavigate()
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin123')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')

  if (isAdmin) return <Navigate to="/admin" replace />

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (login(username.trim(), password)) {
      navigate('/admin')
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="admin-login">
      <form className="login-card" onSubmit={onSubmit}>
        <h1>Admin Portal</h1>
        <p>Sign in to manage tournaments, players, banners, bans, and weather.</p>
        <label>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            autoFocus
          />
        </label>
        <label>
          Password
          <div className="password-field">
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button type="button" onClick={() => setShowPass((v) => !v)}>
              {showPass ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button type="submit">Sign in</button>
        <p className="login-hint">Demo: admin / admin123</p>
        <Link to="/">← Back to website</Link>
      </form>
    </div>
  )
}

export function RequireAdmin() {
  const { isAdmin } = useStore()
  if (!isAdmin) return <Navigate to="/admin/login" replace />
  return <Outlet />
}

const navItems = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/tournaments', label: 'Tournaments' },
  { to: '/admin/bans', label: 'Bans' },
  { to: '/admin/banners', label: 'Banners' },
  { to: '/admin/weather', label: 'Weather' },
  { to: '/admin/settings', label: 'Settings' },
]

export function AdminShell() {
  const { logout, data } = useStore()
  const navigate = useNavigate()
  const bannedClubs = data.tournaments.filter((t) => t.banned).length
  const bannedPlayers = data.tournaments.reduce(
    (n, t) => n + t.players.filter((p) => p.banned).length,
    0,
  )
  const banBadge = bannedClubs + bannedPlayers

  return (
    <div className="admin-shell">
      <aside className="admin-nav">
        <div className="admin-brand">
          <strong>{data.settings.siteName}</strong>
          <span>Admin</span>
        </div>
        <nav>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {item.label}
              {item.to === '/admin/bans' && banBadge > 0 ? (
                <span className="nav-count">{banBadge}</span>
              ) : null}
            </NavLink>
          ))}
        </nav>
        <div className="admin-nav-foot">
          <Link to="/" target="_blank" rel="noreferrer">
            View site ↗
          </Link>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/admin/login')
            }}
          >
            Logout
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}
