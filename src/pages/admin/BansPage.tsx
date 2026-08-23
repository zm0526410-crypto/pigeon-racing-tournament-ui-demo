import { Link } from 'react-router-dom'
import { useStore } from '../../store/StoreContext'
import { useToast } from '../../components/Toast'

export function BansPage() {
  const { data, saveTournament } = useStore()
  const { push } = useToast()

  const bannedClubs = data.tournaments.filter((t) => t.banned)
  const bannedPlayers = data.tournaments.flatMap((t) =>
    t.players
      .filter((p) => p.banned)
      .map((p) => ({ tournament: t, player: p })),
  )
  const bannedPigeons = data.tournaments.flatMap((t) =>
    t.players.flatMap((p) =>
      p.pigeons
        .filter((pg) => pg.banned)
        .map((pg) => ({ tournament: t, player: p, pigeon: pg })),
    ),
  )

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>Bans</h1>
          <p>Overview of banned clubs, players, and pigeons. Edit details inside each tournament.</p>
        </div>
      </header>

      <section className="admin-card">
        <h2>Banned clubs ({bannedClubs.length})</h2>
        {bannedClubs.length === 0 ? (
          <p className="muted">No clubs banned.</p>
        ) : (
          <ul className="ban-list">
            {bannedClubs.map((t) => (
              <li key={t.id}>
                <div>
                  <strong>{t.sidebarLabel}</strong>
                  <div className="muted">{t.banReason || 'No reason provided'}</div>
                </div>
                <div className="row-actions">
                  <Link to={`/admin/tournaments/${t.id}`}>Edit</Link>
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      saveTournament({ ...t, banned: false, banReason: '' })
                      push('Club unbanned')
                    }}
                  >
                    Unban
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="admin-card">
        <h2>Banned players ({bannedPlayers.length})</h2>
        {bannedPlayers.length === 0 ? (
          <p className="muted">No players banned.</p>
        ) : (
          <ul className="ban-list">
            {bannedPlayers.map(({ tournament, player }) => (
              <li key={`${tournament.id}-${player.id}`}>
                <div>
                  <strong>{player.name}</strong>
                  <div className="muted">
                    {tournament.sidebarLabel} — {player.banReason || 'No reason'}
                  </div>
                </div>
                <div className="row-actions">
                  <Link to={`/admin/tournaments/${tournament.id}`}>Edit</Link>
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      saveTournament({
                        ...tournament,
                        players: tournament.players.map((p) =>
                          p.id === player.id ? { ...p, banned: false, banReason: '' } : p,
                        ),
                      })
                      push('Player unbanned')
                    }}
                  >
                    Unban
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="admin-card">
        <h2>Banned pigeons ({bannedPigeons.length})</h2>
        {bannedPigeons.length === 0 ? (
          <p className="muted">No pigeons banned.</p>
        ) : (
          <ul className="ban-list">
            {bannedPigeons.map(({ tournament, player, pigeon }) => (
              <li key={`${tournament.id}-${player.id}-${pigeon.id}`}>
                <div>
                  <strong>
                    {pigeon.ringNo || 'No ring'} {pigeon.label ? `(${pigeon.label})` : ''}
                  </strong>
                  <div className="muted">
                    {player.name} · {tournament.sidebarLabel} —{' '}
                    {pigeon.banReason || 'No reason'}
                  </div>
                </div>
                <div className="row-actions">
                  <Link to={`/admin/tournaments/${tournament.id}`}>Edit</Link>
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      saveTournament({
                        ...tournament,
                        players: tournament.players.map((p) =>
                          p.id === player.id
                            ? {
                                ...p,
                                pigeons: p.pigeons.map((pg) =>
                                  pg.id === pigeon.id
                                    ? { ...pg, banned: false, banReason: '' }
                                    : pg,
                                ),
                              }
                            : p,
                        ),
                      })
                      push('Pigeon unbanned')
                    }}
                  >
                    Unban
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
