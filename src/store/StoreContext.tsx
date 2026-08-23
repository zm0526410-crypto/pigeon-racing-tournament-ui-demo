import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  ADMIN_PASS,
  ADMIN_USER,
  AUTH_KEY,
  STORAGE_KEY,
  seedData,
  type AppData,
  type Banner,
  type Player,
  type SiteSettings,
  type Tournament,
  type WeatherCity,
} from '../data/seed'
import { sumRaceTimes, uid } from '../utils/time'
import { normalizeAppData } from '../utils/normalize'

type StoreValue = {
  data: AppData
  isAdmin: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
  resetData: () => void
  setHomeTournament: (id: string) => void
  updateSettings: (settings: Partial<SiteSettings>) => void
  saveTournament: (tournament: Tournament) => void
  deleteTournament: (id: string) => void
  setBanners: (banners: Banner[]) => void
  setWeatherCities: (cities: WeatherCity[]) => void
  upsertPlayer: (tournamentId: string, player: Player) => void
  deletePlayer: (tournamentId: string, playerId: string) => void
  getTournament: (idOrSlug: string) => Tournament | undefined
}

const StoreContext = createContext<StoreValue | null>(null)

function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return normalizeAppData(seedData)
    return normalizeAppData(JSON.parse(raw) as AppData)
  } catch {
    return normalizeAppData(seedData)
  }
}

function persist(data: AppData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => loadData())
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem(AUTH_KEY) === '1')

  useEffect(() => {
    persist(data)
  }, [data])

  const patch = useCallback((updater: (prev: AppData) => AppData) => {
    setData((prev) => updater(prev))
  }, [])

  const login = useCallback((username: string, password: string) => {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      localStorage.setItem(AUTH_KEY, '1')
      setIsAdmin(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY)
    setIsAdmin(false)
  }, [])

  const resetData = useCallback(() => {
    const fresh = normalizeAppData(seedData)
    setData(fresh)
    persist(fresh)
  }, [])

  const setHomeTournament = useCallback(
    (id: string) => patch((prev) => ({ ...prev, homeTournamentId: id })),
    [patch],
  )

  const updateSettings = useCallback(
    (settings: Partial<SiteSettings>) =>
      patch((prev) => ({ ...prev, settings: { ...prev.settings, ...settings } })),
    [patch],
  )

  const saveTournament = useCallback(
    (tournament: Tournament) =>
      patch((prev) => {
        const players = tournament.players
          .map((p) => ({
            ...p,
            total: sumRaceTimes(p.days),
            banned: Boolean(p.banned),
            banReason: p.banReason || '',
            pigeons: p.pigeons || [],
          }))
          .sort((a, b) => {
            if (a.banned !== b.banned) return a.banned ? 1 : -1
            const [am, as] = a.total.split(':').map(Number)
            const [bm, bs] = b.total.split(':').map(Number)
            return bm * 60 + bs - (am * 60 + as)
          })
          .map((p, i) => ({ ...p, no: i + 1 }))
        const normalized = {
          ...tournament,
          players,
          banned: Boolean(tournament.banned),
          banReason: tournament.banReason || '',
        }
        const idx = prev.tournaments.findIndex((t) => t.id === normalized.id)
        const tournaments =
          idx >= 0
            ? prev.tournaments.map((t) => (t.id === normalized.id ? normalized : t))
            : [...prev.tournaments, normalized]
        return { ...prev, tournaments }
      }),
    [patch],
  )

  const deleteTournament = useCallback(
    (id: string) =>
      patch((prev) => ({
        ...prev,
        tournaments: prev.tournaments.filter((t) => t.id !== id),
        homeTournamentId:
          prev.homeTournamentId === id
            ? prev.tournaments.find((t) => t.id !== id)?.id || ''
            : prev.homeTournamentId,
      })),
    [patch],
  )

  const setBanners = useCallback(
    (banners: Banner[]) => patch((prev) => ({ ...prev, banners })),
    [patch],
  )

  const setWeatherCities = useCallback(
    (weatherCities: WeatherCity[]) => patch((prev) => ({ ...prev, weatherCities })),
    [patch],
  )

  const upsertPlayer = useCallback(
    (tournamentId: string, player: Player) =>
      patch((prev) => ({
        ...prev,
        tournaments: prev.tournaments.map((t) => {
          if (t.id !== tournamentId) return t
          const exists = t.players.some((p) => p.id === player.id)
          const players = exists
            ? t.players.map((p) => (p.id === player.id ? { ...player, total: sumRaceTimes(player.days) } : p))
            : [...t.players, { ...player, id: player.id || uid('p'), total: sumRaceTimes(player.days) }]
          return { ...t, players }
        }),
      })),
    [patch],
  )

  const deletePlayer = useCallback(
    (tournamentId: string, playerId: string) =>
      patch((prev) => ({
        ...prev,
        tournaments: prev.tournaments.map((t) =>
          t.id === tournamentId
            ? { ...t, players: t.players.filter((p) => p.id !== playerId) }
            : t,
        ),
      })),
    [patch],
  )

  const getTournament = useCallback(
    (idOrSlug: string) =>
      data.tournaments.find((t) => t.id === idOrSlug || t.slug === idOrSlug),
    [data.tournaments],
  )

  const value = useMemo(
    () => ({
      data,
      isAdmin,
      login,
      logout,
      resetData,
      setHomeTournament,
      updateSettings,
      saveTournament,
      deleteTournament,
      setBanners,
      setWeatherCities,
      upsertPlayer,
      deletePlayer,
      getTournament,
    }),
    [
      data,
      isAdmin,
      login,
      logout,
      resetData,
      setHomeTournament,
      updateSettings,
      saveTournament,
      deleteTournament,
      setBanners,
      setWeatherCities,
      upsertPlayer,
      deletePlayer,
      getTournament,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
