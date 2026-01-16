import { useFetch } from '../hooks/useFetch'
import { fetchLaunches } from '../services/spacexApi'
import LaunchesPerYear from './charts/LaunchesPerYear'
import SuccessRatePie from './charts/SuccessRatePie'
import LaunchesTrend from './charts/LaunchesTrend'

function Dashboard() {
  const { data: launches, loading, error } = useFetch(fetchLaunches)

  if (loading) {
    return <div className="loading">Chargement des statistiques...</div>
  }

  if (error) {
    return <div className="error">Erreur: {error}</div>
  }

  return (
    <section className="dashboard">
      <h2>Statistiques des lancements SpaceX</h2>
      <div className="charts-grid">
        <LaunchesPerYear launches={launches} />
        <SuccessRatePie launches={launches} />
        <LaunchesTrend launches={launches} />
      </div>
    </section>
  )
}

export default Dashboard
