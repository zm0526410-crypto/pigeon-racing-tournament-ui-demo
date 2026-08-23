import { Fragment, useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import type { Pigeon, Player, Tournament } from '../../data/seed'
import { useStore } from '../../store/StoreContext'
import { useToast } from '../../components/Toast'
import { sumRaceTimes, uid } from '../../utils/time'

type PlayerFilter = 'all' | 'active' | 'banned'

export function TournamentEditPage() {
  const { id = '' } = useParams()
  const { getTournament, saveTournament } = useStore()
  const { push } = useToast()
  const existing = getTournament(id)
  const [draft, setDraft] = useState<Tournament | null>(null)
  const [dirty, setDirty] = useState(false)
  const [openPigeons, setOpenPigeons] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<PlayerFilter>('all')

  useEffect(() => {
    const t = getTournament(id)
    setDraft(t ? structuredClone(t) : null)
    setDirty(false)
  }, [id, getTournament])

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!dirty) return
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        const form = document.getElementById('tournament-form') as HTMLFormElement | null
        form?.requestSubmit()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const visiblePlayers = useMemo(() => {
    if (!draft) return []
    const q = query.trim().toLowerCase()
    return draft.players.filter((p) => {
      if (filter === 'banned' && !p.banned) return false
      if (filter === 'active' && p.banned) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.pigeons.some((pg) => pg.ringNo.toLowerCase().includes(q))
      )
    })
  }, [draft, query, filter])

  if (!existing) return <Navigate to="/admin/tournaments" replace />
  if (!draft) return <p className="empty-state">Loading…</p>

  const datesText = draft.raceDates.join(', ')
  const bannedPlayers = draft.players.filter((p) => p.banned).length

  function markDirty() {
    setDirty(true)
  }

  function updateField<K extends keyof Tournament>(key: K, value: Tournament[K]) {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev))
    markDirty()
  }

  function onDatesChange(value: string) {
    const raceDates = value
      .split(',')
      .map((d) => d.trim())
      .filter(Boolean)
    setDraft((prev) => {
      if (!prev) return prev
      const players = prev.players.map((p) => {
        const days = raceDates.map((_, i) => p.days[i] || '00:00')
        return { ...p, days, total: sumRaceTimes(days) }
      })
      return { ...prev, raceDates, players }
    })
    markDirty()
  }

  function updatePlayer(playerId: string, patch: Partial<Player>) {
    setDraft((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        players: prev.players.map((p) => {
          if (p.id !== playerId) return p
          const next = { ...p, ...patch }
          if (patch.days) next.total = sumRaceTimes(next.days)
          if (patch.pigeons) next.totalPigeons = patch.pigeons.length || next.totalPigeons
          return next
        }),
      }
    })
    markDirty()
  }

  function updatePigeon(playerId: string, pigeonId: string, patch: Partial<Pigeon>) {
    setDraft((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        players: prev.players.map((p) => {
          if (p.id !== playerId) return p
          return {
            ...p,
            pigeons: p.pigeons.map((pg) => (pg.id === pigeonId ? { ...pg, ...patch } : pg)),
          }
        }),
      }
    })
    markDirty()
  }

  function addPigeon(playerId: string) {
    const pigeon: Pigeon = {
      id: uid('pg'),
      ringNo: '',
      label: 'New pigeon',
      banned: false,
      banReason: '',
    }
    setDraft((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        players: prev.players.map((p) => {
          if (p.id !== playerId) return p
          const pigeons = [...p.pigeons, pigeon]
          return { ...p, pigeons, totalPigeons: pigeons.length }
        }),
      }
    })
    setOpenPigeons(playerId)
    markDirty()
  }

  function removePigeon(playerId: string, pigeonId: string) {
    setDraft((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        players: prev.players.map((p) => {
          if (p.id !== playerId) return p
          const pigeons = p.pigeons.filter((pg) => pg.id !== pigeonId)
          return { ...p, pigeons, totalPigeons: pigeons.length }
        }),
      }
    })
    markDirty()
  }

  function addPlayer() {
    setDraft((prev) => {
      if (!prev) return prev
      const player: Player = {
        id: uid('p'),
        no: prev.players.length + 1,
        name: 'New Player',
        location: '',
        totalPigeons: 0,
        days: prev.raceDates.map(() => '00:00'),
        total: '00:00',
        banned: false,
        banReason: '',
        pigeons: [],
      }
      return { ...prev, players: [...prev.players, player] }
    })
    markDirty()
    push('Player added — remember to save', 'info')
  }

  function removePlayer(playerId: string, name: string) {
    if (!confirm(`Remove player “${name}”?`)) return
    setDraft((prev) =>
      prev ? { ...prev, players: prev.players.filter((p) => p.id !== playerId) } : prev,
    )
    markDirty()
  }

  function onSave(e: FormEvent) {
    e.preventDefault()
    if (!draft) return
    saveTournament(draft)
    setDirty(false)
    push('Tournament saved')
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <p className="crumb">
            <Link to="/admin/tournaments">Tournaments</Link> / Edit
          </p>
          <h1>{draft.sidebarLabel || 'Edit tournament'}</h1>
          <p>
            {draft.players.length} players · {bannedPlayers} banned ·{' '}
            <Link to={`/result/${draft.slug}`} target="_blank" rel="noreferrer">
              Preview public page ↗
            </Link>
          </p>
        </div>
      </header>

      <form id="tournament-form" className="admin-form" onSubmit={onSave}>
        <section className="admin-card grid-2">
          <label>
            Title
            <input value={draft.title} onChange={(e) => updateField('title', e.target.value)} required />
          </label>
          <label>
            Sidebar label
            <input
              value={draft.sidebarLabel}
              onChange={(e) => updateField('sidebarLabel', e.target.value)}
              required
            />
          </label>
          <label>
            URL slug
            <input value={draft.slug} onChange={(e) => updateField('slug', e.target.value)} required />
          </label>
          <label>
            Start time
            <input
              value={draft.startTime}
              onChange={(e) => updateField('startTime', e.target.value)}
              required
            />
          </label>
          <label className="full">
            Race dates (comma separated)
            <input value={datesText} onChange={(e) => onDatesChange(e.target.value)} />
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => updateField('published', e.target.checked)}
            />
            Published on public site
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={draft.banned}
              onChange={(e) => updateField('banned', e.target.checked)}
            />
            Ban this club / tournament
          </label>
          {draft.banned ? (
            <label className="full">
              Club ban reason
              <input
                value={draft.banReason}
                onChange={(e) => updateField('banReason', e.target.value)}
                placeholder="Why is this club banned?"
              />
            </label>
          ) : null}
        </section>

        <section className="admin-card">
          <div className="section-head wrap">
            <h2>Players, flying times & bans</h2>
            <div className="header-actions">
              <input
                className="inline-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search players / rings…"
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as PlayerFilter)}
                aria-label="Filter players"
              >
                <option value="all">All players</option>
                <option value="active">Active only</option>
                <option value="banned">Banned only</option>
              </select>
              <button type="button" className="btn ghost" onClick={addPlayer}>
                + Add player
              </button>
            </div>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table compact">
              <thead>
                <tr>
                  <th>Ban</th>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Pigeons</th>
                  {draft.raceDates.map((d) => (
                    <th key={d}>{d}</th>
                  ))}
                  <th>Total</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {visiblePlayers.length === 0 ? (
                  <tr>
                    <td colSpan={6 + draft.raceDates.length} className="empty-row">
                      No players match this filter.
                    </td>
                  </tr>
                ) : (
                  visiblePlayers.map((player) => (
                    <Fragment key={player.id}>
                      <tr className={player.banned ? 'row-banned' : undefined}>
                        <td>
                          <input
                            type="checkbox"
                            checked={player.banned}
                            title="Ban player"
                            onChange={(e) =>
                              updatePlayer(player.id, {
                                banned: e.target.checked,
                                banReason: e.target.checked
                                  ? player.banReason || 'Disqualified'
                                  : '',
                              })
                            }
                          />
                        </td>
                        <td>
                          <input
                            value={player.name}
                            onChange={(e) => updatePlayer(player.id, { name: e.target.value })}
                          />
                          {player.banned ? (
                            <input
                              className="ban-reason-input"
                              value={player.banReason}
                              placeholder="Player ban reason"
                              onChange={(e) =>
                                updatePlayer(player.id, { banReason: e.target.value })
                              }
                            />
                          ) : null}
                        </td>
                        <td>
                          <input
                            value={player.location}
                            onChange={(e) => updatePlayer(player.id, { location: e.target.value })}
                          />
                        </td>
                        <td>
                          <div className="pigeon-cell">
                            <input
                              type="number"
                              min={0}
                              value={player.totalPigeons}
                              onChange={(e) =>
                                updatePlayer(player.id, {
                                  totalPigeons: Number(e.target.value) || 0,
                                })
                              }
                            />
                            <button
                              type="button"
                              className="link"
                              onClick={() =>
                                setOpenPigeons((cur) => (cur === player.id ? null : player.id))
                              }
                            >
                              {openPigeons === player.id ? 'Hide' : 'Rings'} (
                              {player.pigeons.filter((p) => p.banned).length} banned)
                            </button>
                          </div>
                        </td>
                        {player.days.map((time, index) => (
                          <td key={`${player.id}-${index}`}>
                            <input
                              value={time}
                              disabled={player.banned}
                              placeholder="00:00"
                              onChange={(e) => {
                                const days = [...player.days]
                                days[index] = e.target.value
                                updatePlayer(player.id, { days })
                              }}
                            />
                          </td>
                        ))}
                        <td>
                          <strong>{sumRaceTimes(player.days)}</strong>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="link danger"
                            onClick={() => removePlayer(player.id, player.name)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                      {openPigeons === player.id ? (
                        <tr className="pigeon-editor-row">
                          <td colSpan={6 + draft.raceDates.length}>
                            <div className="pigeon-editor">
                              <div className="section-head">
                                <strong>Pigeons for {player.name}</strong>
                                <button
                                  type="button"
                                  className="btn ghost"
                                  onClick={() => addPigeon(player.id)}
                                >
                                  + Add pigeon
                                </button>
                              </div>
                              {player.pigeons.length === 0 ? (
                                <p className="muted">
                                  No ring numbers yet. Add pigeons to ban individually.
                                </p>
                              ) : (
                                <table className="admin-table compact">
                                  <thead>
                                    <tr>
                                      <th>Ban</th>
                                      <th>Ring no.</th>
                                      <th>Label</th>
                                      <th>Ban reason</th>
                                      <th />
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {player.pigeons.map((pg) => (
                                      <tr
                                        key={pg.id}
                                        className={pg.banned ? 'row-banned' : undefined}
                                      >
                                        <td>
                                          <input
                                            type="checkbox"
                                            checked={pg.banned}
                                            onChange={(e) =>
                                              updatePigeon(player.id, pg.id, {
                                                banned: e.target.checked,
                                                banReason: e.target.checked
                                                  ? pg.banReason || 'Banned from race'
                                                  : '',
                                              })
                                            }
                                          />
                                        </td>
                                        <td>
                                          <input
                                            value={pg.ringNo}
                                            placeholder="Ring number"
                                            onChange={(e) =>
                                              updatePigeon(player.id, pg.id, {
                                                ringNo: e.target.value,
                                              })
                                            }
                                          />
                                        </td>
                                        <td>
                                          <input
                                            value={pg.label}
                                            onChange={(e) =>
                                              updatePigeon(player.id, pg.id, {
                                                label: e.target.value,
                                              })
                                            }
                                          />
                                        </td>
                                        <td>
                                          <input
                                            value={pg.banReason}
                                            disabled={!pg.banned}
                                            onChange={(e) =>
                                              updatePigeon(player.id, pg.id, {
                                                banReason: e.target.value,
                                              })
                                            }
                                          />
                                        </td>
                                        <td>
                                          <button
                                            type="button"
                                            className="link danger"
                                            onClick={() => removePigeon(player.id, pg.id)}
                                          >
                                            Remove
                                          </button>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              )}
                            </div>
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </form>

      <div className={`sticky-save ${dirty ? 'dirty' : ''}`}>
        <div>
          {dirty ? (
            <span className="unsaved">Unsaved changes</span>
          ) : (
            <span className="muted">All changes saved</span>
          )}
          <span className="muted save-hint">Ctrl/Cmd + S</span>
        </div>
        <button type="submit" form="tournament-form" className="btn" disabled={!dirty}>
          Save changes
        </button>
      </div>
    </div>
  )
}
