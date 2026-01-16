import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function LaunchesPerYear({ launches }) {
  // Compter les lancements par année
  const launchesByYear = launches.reduce((acc, launch) => {
    const year = new Date(launch.date_utc).getFullYear()
    acc[year] = (acc[year] || 0) + 1
    return acc
  }, {})

  // Convertir en format pour Recharts
  const data = Object.entries(launchesByYear)
    .map(([year, count]) => ({ year, lancements: count }))
    .sort((a, b) => a.year - b.year)

  return (
    <div className="chart-container">
      <h3>Nombre de lancements par année</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="lancements" fill="#005288" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LaunchesPerYear
