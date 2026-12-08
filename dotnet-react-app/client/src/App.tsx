import { useEffect, useState } from 'react'
import './App.css'

type Forecast = {
  date: string
  temperatureC: number
  temperatureF: number
  summary: string | null
}

function App() {
  const [forecasts, setForecasts] = useState<Forecast[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/weatherforecast')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(setForecasts)
      .catch((err) => setError(`Could not reach the API (${err.message}). Is it running?`))
  }, [])

  return (
    <main>
      <h1>Weather forecast</h1>
      <p>Data served by the ASP.NET Core API.</p>
      {error && <p role="alert">{error}</p>}
      {!error && forecasts.length === 0 && <p>Loading…</p>}
      {forecasts.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Temp (°C)</th>
              <th>Temp (°F)</th>
              <th>Summary</th>
            </tr>
          </thead>
          <tbody>
            {forecasts.map((f) => (
              <tr key={f.date}>
                <td>{f.date}</td>
                <td>{f.temperatureC}</td>
                <td>{f.temperatureF}</td>
                <td>{f.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}

export default App
