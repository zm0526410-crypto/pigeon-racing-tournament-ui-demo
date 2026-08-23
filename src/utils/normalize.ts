import type { AppData, Banner, Pigeon, Player, Tournament } from '../data/seed'
import { seedData } from '../data/seed'

export function normalizePigeon(raw: Partial<Pigeon> & { id?: string }): Pigeon {
  return {
    id: raw.id || `pg-${Math.random().toString(36).slice(2, 8)}`,
    ringNo: raw.ringNo || '',
    label: raw.label || '',
    banned: Boolean(raw.banned),
    banReason: raw.banReason || '',
  }
}

export function normalizePlayer(
  raw: Partial<Player> & Pick<Player, 'id' | 'no' | 'name' | 'location' | 'days' | 'total'>,
): Player {
  const pigeons = (raw.pigeons || []).map(normalizePigeon)
  return {
    id: raw.id,
    no: raw.no,
    name: raw.name,
    location: raw.location,
    totalPigeons: raw.totalPigeons ?? pigeons.length,
    days: raw.days,
    total: raw.total,
    banned: Boolean(raw.banned),
    banReason: raw.banReason || '',
    pigeons,
  }
}

export function normalizeTournament(raw: Partial<Tournament> & Pick<Tournament, 'id' | 'slug' | 'title'>): Tournament {
  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title,
    sidebarLabel: raw.sidebarLabel || raw.title,
    startTime: raw.startTime || '05:30:00',
    raceDates: raw.raceDates || [],
    players: (raw.players || []).map((p) =>
      normalizePlayer({
        id: p.id,
        no: p.no,
        name: p.name,
        location: p.location,
        totalPigeons: p.totalPigeons,
        days: p.days || [],
        total: p.total || '00:00',
        banned: p.banned,
        banReason: p.banReason,
        pigeons: p.pigeons,
      }),
    ),
    published: raw.published ?? true,
    banned: Boolean(raw.banned),
    banReason: raw.banReason || '',
  }
}

export function normalizeBanner(raw: Partial<Banner> & { id?: string }): Banner {
  return {
    id: raw.id || `bn-${Math.random().toString(36).slice(2, 8)}`,
    title: raw.title || 'Banner',
    subtitle: raw.subtitle || '',
    imageUrl: raw.imageUrl || '/banners/banner-1.png',
    tone: raw.tone || 'slide-a',
  }
}

export function normalizeAppData(raw: Partial<AppData> | null | undefined): AppData {
  const base = structuredClone(seedData)
  if (!raw) return base
  return {
    ...base,
    ...raw,
    settings: (() => {
      const settings = { ...base.settings, ...(raw.settings || {}) }
      if (settings.developerCredit === 'Abdul Jabbar') {
        settings.developerCredit = 'Zulqarnain Majeed'
      }
      return settings
    })(),
    banners: (raw.banners?.length ? raw.banners : base.banners).map(normalizeBanner),
    weatherCities: raw.weatherCities?.length ? raw.weatherCities : base.weatherCities,
    homeTournamentId: raw.homeTournamentId || base.homeTournamentId,
    tournaments: (raw.tournaments || base.tournaments).map((t) => normalizeTournament(t)),
  }
}

export function activePigeonCount(player: Player): number {
  if (player.pigeons.length === 0) return player.totalPigeons
  return player.pigeons.filter((p) => !p.banned).length
}

export function bannedPigeonCount(player: Player): number {
  return player.pigeons.filter((p) => p.banned).length
}
