import { sales, summary, money } from '../data/sampleData'
import { PageTitle, Card, StatCard } from '../components/UI'

export default function Sales() {
  return (
    <>
      <PageTitle icon="💵" title="Ventas" subtitle="Historial de hoy" />
      <div className="stats">
        <StatCard label="Total vendido" value={money(summary.salesToday)} />
        <StatCard label="Ventas" value={summary.salesCount} tone="blue" />
      </div>
      <Card>
        {sales.map((s) => (
          <div className="row" key={s.id}>
            <div><strong>Venta #{s.id}</strong><small>{s.time} · {s.items} artículos · {s.method}</small></div>
            <strong>{money(s.total)}</strong>
          </div>
        ))}
      </Card>
    </>
  )
}
