import { Fragment, useMemo, useState } from 'react'
import type { Tournament } from '../data/seed'
import { activePigeonCount, bannedPigeonCount } from '../utils/normalize'
import { DefaultAvatar } from './DefaultAvatar'

export function ResultsTable({ tournament }: { tournament: Tournament }) {
  const [activeDate, setActiveDate] = useState<'total' | number>('total')
  const [query, setQuery] = useState('')
  const [hideBanned, setHideBanned] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tournament.players.filter((p) => {
      if (hideBanned && p.banned) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        String(p.no).includes(q)
      )
    })
  }, [tournament.players, query, hideBanned])

  const bannedCount = tournament.players.filter((p) => p.banned).length
  const activeCount = tournament.players.length - bannedCount

  return (
    <div className={`result-panel ${tournament.banned ? 'club-banned' : ''}`}>
      {tournament.banned ? (
        <div className="ban-banner">
          <strong>Club banned</strong>
          <span>{tournament.banReason || 'This club/tournament is currently banned.'}</span>
        </div>
      ) : null}

      <h2 className="tournament-title">{tournament.title}</h2>
      <h3 className="start-time">Start Time: {tournament.startTime}</h3>

      <div className="results-toolbar">
        <label className="search-field">
          <span className="sr-only">Search players</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search player or location…"
          />
        </label>
        <label className="toolbar-check">
          <input
            type="checkbox"
            checked={hideBanned}
            onChange={(e) => setHideBanned(e.target.checked)}
          />
          Hide banned
        </label>
        <div className="results-meta">
          <span>{activeCount} active</span>
          {bannedCount > 0 ? <span>{bannedCount} banned</span> : null}
          <span>{filtered.length} shown</span>
        </div>
      </div>

      <div className="date-tabs sticky-tabs" role="tablist" aria-label="Race dates">
        {tournament.raceDates.map((date, index) => (
          <button
            key={date}
            type="button"
            role="tab"
            aria-selected={activeDate === index}
            className={activeDate === index ? 'active' : undefined}
            onClick={() => setActiveDate(index)}
          >
            {date}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={activeDate === 'total'}
          className={activeDate === 'total' ? 'active' : undefined}
          onClick={() => setActiveDate('total')}
        >
          Total
        </button>
      </div>

      <div className="table-wrap">
        <p className="scroll-hint">Swipe / scroll sideways to see all race days</p>
        <table className="results-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Pic</th>
              <th>Player Name</th>
              <th>Total Pigeons</th>
              {tournament.raceDates.map((date, index) => (
                <th key={date} className={activeDate === index ? 'col-focus' : undefined}>
                  {date}
                </th>
              ))}
              <th className={activeDate === 'total' ? 'col-focus' : undefined}>Total</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5 + tournament.raceDates.length} className="empty-row">
                  No players match your search.
                </td>
              </tr>
            ) : (
              filtered.map((player, index) => {
                const bannedBirds = bannedPigeonCount(player)
                const activeBirds = activePigeonCount(player)
                const showMedal = !player.banned && !query && index < 3
                const rankClass = showMedal ? `rank-${index + 1}` : ''
                const canExpand = player.pigeons.length > 0
                const medal = showMedal ? ['🥇', '🥈', '🥉'][index] : null
                return (
                  <Fragment key={player.id}>
                    <tr
                      className={[
                        player.banned ? 'player-banned' : '',
                        rankClass,
                        canExpand ? 'expandable' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => {
                        if (!canExpand) return
                        setExpanded((cur) => (cur === player.id ? null : player.id))
                      }}
                    >
                      <td>
                        <span className="rank-cell">
                          {medal ? <span aria-hidden="true">{medal}</span> : null}
                          <span>{player.banned ? '—' : player.no}</span>
                        </span>
                      </td>
                      <td>
                        <DefaultAvatar />
                      </td>
                      <td className="player-cell">
                        <strong>{player.name}</strong>
                        <em>{player.location}</em>
                        {player.banned ? (
                          <span className="ban-tag" title={player.banReason}>
                            Banned{player.banReason ? `: ${player.banReason}` : ''}
                          </span>
                        ) : null}
                        {!player.banned && bannedBirds > 0 ? (
                          <span className="ban-tag soft">
                            {bannedBirds} pigeon{bannedBirds > 1 ? 's' : ''} banned
                          </span>
                        ) : null}
                        {canExpand ? (
                          <button
                            type="button"
                            className="link expand-link"
                            onClick={(e) => {
                              e.stopPropagation()
                              setExpanded((cur) => (cur === player.id ? null : player.id))
                            }}
                          >
                            {expanded === player.id ? 'Hide rings' : 'Show rings'}
                          </button>
                        ) : null}
                      </td>
                      <td>
                        {player.pigeons.length > 0 ? (
                          <>
                            {activeBirds}
                            {bannedBirds > 0 ? (
                              <span className="muted-count"> / {player.pigeons.length}</span>
                            ) : null}
                          </>
                        ) : (
                          player.totalPigeons
                        )}
                      </td>
                      {player.days.map((time, dayIndex) => (
                        <td
                          key={`${player.id}-${dayIndex}`}
                          className={
                            player.banned
                              ? 'banned-time'
                              : activeDate === dayIndex
                                ? 'col-focus'
                                : time === '00:00'
                                  ? 'zero'
                                  : undefined
                          }
                        >
                          {player.banned ? 'BAN' : time}
                        </td>
                      ))}
                      <td
                        className={
                          player.banned
                            ? 'banned-time'
                            : activeDate === 'total'
                              ? 'col-focus total-cell'
                              : 'total-cell'
                        }
                      >
                        {player.banned ? 'BAN' : player.total}
                      </td>
                    </tr>
                    {expanded === player.id ? (
                      <tr className="rings-row">
                        <td colSpan={5 + tournament.raceDates.length}>
                          <div className="rings-panel">
                            {player.pigeons.map((pg) => (
                              <div
                                key={pg.id}
                                className={`ring-chip ${pg.banned ? 'banned' : ''}`}
                              >
                                <strong>{pg.ringNo || 'No ring'}</strong>
                                <span>{pg.label || 'Pigeon'}</span>
                                {pg.banned ? (
                                  <em>{pg.banReason || 'Banned'}</em>
                                ) : (
                                  <em>Active</em>
                                )}
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
