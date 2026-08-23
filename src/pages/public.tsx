import { Navigate, useParams } from 'react-router-dom'
import { ResultsTable } from '../components/ResultsTable'
import { useStore } from '../store/StoreContext'

export function HomePage() {
  const { data, getTournament } = useStore()
  const tournament = getTournament(data.homeTournamentId)
  if (!tournament) {
    return <p className="empty-state">No home tournament configured.</p>
  }
  return <ResultsTable tournament={tournament} />
}

export function ResultPage() {
  const { id = '' } = useParams()
  const { getTournament } = useStore()
  const tournament = getTournament(id)
  if (!tournament || !tournament.published) {
    return <Navigate to="/" replace />
  }
  return <ResultsTable tournament={tournament} />
}

export function WeatherPage() {
  const { data } = useStore()
  return (
    <div className="weather-panel">
      <h2>Weather Dashboard</h2>
      <p className="weather-sub">Race-day conditions for key flying areas</p>
      <div className="weather-grid">
        {data.weatherCities.map((city) => (
          <article key={city.id} className="weather-card">
            <h3>{city.name}</h3>
            <p className="temp">{city.tempC}°C</p>
            <p className="condition">{city.condition}</p>
            <dl>
              <div>
                <dt>Wind</dt>
                <dd>{city.windKmh} km/h</dd>
              </div>
              <div>
                <dt>Humidity</dt>
                <dd>{city.humidity}%</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  )
}
