import { useParams, Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { fetchLaunchById } from '../services/spacexApi'

function LaunchDetail() {
  const { id } = useParams()
  const { data: launch, loading, error } = useFetch(
    () => fetchLaunchById(id),
    [id]
  )

  if (loading) {
    return <div className="loading">Chargement du lancement...</div>
  }

  if (error) {
    return <div className="error">Erreur: {error}</div>
  }

  if (!launch) {
    return <div className="error">Lancement non trouvé</div>
  }

  const date = new Date(launch.date_utc).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  const statusText = launch.success === true 
    ? 'Succès' 
    : launch.success === false 
      ? 'Échec' 
      : 'En attente'

  const statusClass = launch.success === true 
    ? 'status-success' 
    : launch.success === false 
      ? 'status-failure' 
      : 'status-pending'

  return (
    <div className="launch-detail">
      <Link to="/" className="back-link">← Retour à la liste</Link>
      
      <div className="launch-detail-header">
        {launch.links?.patch?.large && (
          <img 
            src={launch.links.patch.large} 
            alt={launch.name}
            className="launch-patch"
          />
        )}
        <div className="launch-info">
          <h1>{launch.name}</h1>
          <p className="launch-date">{date}</p>
          <span className={`launch-status ${statusClass}`}>{statusText}</span>
        </div>
      </div>

      <div className="launch-detail-content">
        <section className="detail-section">
          <h2>Détails de la mission</h2>
          <p>{launch.details || 'Aucune description disponible pour cette mission.'}</p>
        </section>

        <section className="detail-section">
          <h2>Informations</h2>
          <ul className="info-list">
            <li><strong>Numéro de vol:</strong> {launch.flight_number}</li>
            <li><strong>Fusée:</strong> {launch.rocket}</li>
            <li><strong>Site de lancement:</strong> {launch.launchpad}</li>
            {launch.payloads?.length > 0 && (
              <li><strong>Charges utiles:</strong> {launch.payloads.length}</li>
            )}
          </ul>
        </section>

        {(launch.links?.webcast || launch.links?.article || launch.links?.wikipedia) && (
          <section className="detail-section">
            <h2>Liens</h2>
            <div className="links-container">
              {launch.links.webcast && (
                <a 
                  href={launch.links.webcast} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="external-link"
                >
                  📺 Vidéo
                </a>
              )}
              {launch.links.article && (
                <a 
                  href={launch.links.article} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="external-link"
                >
                  📰 Article
                </a>
              )}
              {launch.links.wikipedia && (
                <a 
                  href={launch.links.wikipedia} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="external-link"
                >
                  📖 Wikipedia
                </a>
              )}
            </div>
          </section>
        )}

        {launch.links?.flickr?.original?.length > 0 && (
          <section className="detail-section">
            <h2>Photos</h2>
            <div className="photo-gallery">
              {launch.links.flickr.original.slice(0, 4).map((url, index) => (
                <img key={index} src={url} alt={`${launch.name} photo ${index + 1}`} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default LaunchDetail
