import { useFetch } from '../hooks/useFetch'
import { fetchLaunches } from '../services/spacexApi'
import LaunchCard from './LaunchCard'

function LaunchList() {
  const { data: launches, loading, error } = useFetch(fetchLaunches)

  if (loading) {
    return <div className="loading">Chargement des lancements...</div>
  }

  if (error) {
    return <div className="error">Erreur: {error}</div>
  }

  // Trier les lancements du plus récent au plus ancien
  const sortedLaunches = [...launches].sort(
    (a, b) => new Date(b.date_utc) - new Date(a.date_utc)
  )

  return (
    <section className="launch-list-section">
      <h2>Tous les lancements SpaceX</h2>
      <p className="launch-count">{launches.length} lancements au total</p>
      <div className="launch-grid">
        {sortedLaunches.map((launch) => (
          <LaunchCard key={launch.id} launch={launch} />
        ))}
      </div>
    </section>
  )
}

export default LaunchList
