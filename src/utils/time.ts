export function parseRaceTime(value: string): number {
  const cleaned = (value || '00:00').trim()
  const parts = cleaned.split(':').map((p) => Number(p) || 0)
  if (parts.length === 1) return parts[0] * 60
  if (parts.length === 2) return parts[0] * 60 + parts[1]
  return parts[0] * 3600 + parts[1] * 60 + parts[2]
}

export function formatRaceTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export function sumRaceTimes(times: string[]): string {
  return formatRaceTime(times.reduce((acc, t) => acc + parseRaceTime(t), 0))
}

export function uid(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}
