import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function LaunchesTrend({ launches }) {
  // Trier par date
  const sortedLaunches = [...launches].sort(
    (a, b) => new Date(a.date_utc) - new Date(b.date_utc)
  )

  // Créer les données cumulatives par année
  const cumulativeByYear = {}
  let cumulative = 0

  sortedLaunches.forEach(launch => {
    const year = new Date(launch.date_utc).getFullYear()
    cumulative++
    cumulativeByYear[year] = cumulative
  })

  const data = Object.entries(cumulativeByYear)
    .map(([year, total]) => ({ year, total }))

  return (
    <div className="chart-container">
      <h3>Évolution cumulative des lancements</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Area 
            type="monotone" 
            dataKey="total" 
            stroke="#005288" 
            fill="#005288" 
            fillOpacity={0.3}
            name="Total lancements"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LaunchesTrend
