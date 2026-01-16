import { Link } from 'react-router-dom'

function LaunchCard({ launch }) {
  const date = new Date(launch.date_utc).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const statusClass = launch.success === true 
    ? 'status-success' 
    : launch.success === false 
      ? 'status-failure' 
      : 'status-pending'

  const statusText = launch.success === true 
    ? 'Succès' 
    : launch.success === false 
      ? 'Échec' 
      : 'En attente'

  return (
    <Link to={`/launch/${launch.id}`} className="launch-card">
      <div className="launch-card-image">
        {launch.links?.patch?.small ? (
          <img src={launch.links.patch.small} alt={launch.name} />
        ) : (
          <div className="no-image">🚀</div>
        )}
      </div>
      <div className="launch-card-content">
        <h3>{launch.name}</h3>
        <p className="launch-date">{date}</p>
        <span className={`launch-status ${statusClass}`}>{statusText}</span>
      </div>
    </Link>
  )
}

export default LaunchCard
