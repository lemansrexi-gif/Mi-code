import { weekly, money } from '../data/sampleData'
import { PageTitle, Card, StatCard } from '../components/UI'

export default function Reports() {
  const max = Math.max(...weekly.map((d) => d.total))
  const total = weekly.reduce((a, d) => a + d.total, 0)
  return (
    <>
      <PageTitle icon="📈" title="Ganancias y reportes" subtitle="Resumen de la semana" />
      <div className="stats">
        <StatCard label="Ventas semana" value={money(total)} />
        <StatCard label="Ganancia estimada" value={money(total * 0.27)} tone="green" />
      </div>
      <Card>
        <h3 className="card-title">Ventas por día</h3>
        <div className="chart">
          {weekly.map((d) => (
            <div className="chart__col" key={d.day}>
              <small>{d.total}</small>
              <div className="chart__bar" style={{ height: `${(d.total / max) * 100}%` }} />
              <small>{d.day}</small>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}
