import { useState, type FormEvent } from 'react'
import type { WeatherCity } from '../../data/seed'
import { useStore } from '../../store/StoreContext'
import { useToast } from '../../components/Toast'
import { uid } from '../../utils/time'

export function WeatherAdminPage() {
  const { data, setWeatherCities } = useStore()
  const { push } = useToast()
  const [cities, setCities] = useState<WeatherCity[]>(() => structuredClone(data.weatherCities))
  const [saved, setSaved] = useState(false)

  function onSave(e: FormEvent) {
    e.preventDefault()
    setWeatherCities(cities)
    setSaved(true)
    push('Weather cities saved')
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>Weather</h1>
          <p>Cities shown on the public weather dashboard.</p>
        </div>
        <div className="header-actions">
          {saved ? <span className="badge ok">Saved</span> : null}
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setCities((prev) => [
                ...prev,
                {
                  id: uid('w'),
                  name: 'New City',
                  tempC: 30,
                  condition: 'Clear',
                  windKmh: 10,
                  humidity: 40,
                },
              ])
              setSaved(false)
            }}
          >
            + Add city
          </button>
          <button type="submit" form="weather-form" className="btn">
            Save
          </button>
        </div>
      </header>

      <form id="weather-form" onSubmit={onSave}>
        <div className="admin-table-wrap">
          <table className="admin-table compact">
            <thead>
              <tr>
                <th>City</th>
                <th>Temp °C</th>
                <th>Condition</th>
                <th>Wind</th>
                <th>Humidity</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {cities.map((city, index) => (
                <tr key={city.id}>
                  <td>
                    <input
                      value={city.name}
                      onChange={(e) => {
                        const next = [...cities]
                        next[index] = { ...city, name: e.target.value }
                        setCities(next)
                        setSaved(false)
                      }}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={city.tempC}
                      onChange={(e) => {
                        const next = [...cities]
                        next[index] = { ...city, tempC: Number(e.target.value) || 0 }
                        setCities(next)
                        setSaved(false)
                      }}
                    />
                  </td>
                  <td>
                    <input
                      value={city.condition}
                      onChange={(e) => {
                        const next = [...cities]
                        next[index] = { ...city, condition: e.target.value }
                        setCities(next)
                        setSaved(false)
                      }}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={city.windKmh}
                      onChange={(e) => {
                        const next = [...cities]
                        next[index] = { ...city, windKmh: Number(e.target.value) || 0 }
                        setCities(next)
                        setSaved(false)
                      }}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={city.humidity}
                      onChange={(e) => {
                        const next = [...cities]
                        next[index] = { ...city, humidity: Number(e.target.value) || 0 }
                        setCities(next)
                        setSaved(false)
                      }}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="link danger"
                      onClick={() => {
                        setCities(cities.filter((c) => c.id !== city.id))
                        setSaved(false)
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </form>
    </div>
  )
}
