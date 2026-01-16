import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#22c55e', '#ef4444', '#f59e0b']

function SuccessRatePie({ launches }) {
  // Compter les succès, échecs et en attente
  const counts = launches.reduce(
    (acc, launch) => {
      if (launch.success === true) {
        acc.success++
      } else if (launch.success === false) {
        acc.failure++
      } else {
        acc.pending++
      }
      return acc
    },
    { success: 0, failure: 0, pending: 0 }
  )

  const data = [
    { name: 'Succès', value: counts.success },
    { name: 'Échecs', value: counts.failure },
    { name: 'En attente', value: counts.pending },
  ].filter(item => item.value > 0)

  return (
    <div className="chart-container">
      <h3>Répartition des statuts de lancement</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SuccessRatePie
