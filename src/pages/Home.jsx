import { BUSINESS_NAME, summary, sales, products, money } from '../data/sampleData'
import { StatCard, Card } from '../components/UI'
import MenuGrid from '../components/MenuGrid'

export default function Home({ go }) {
  const low = products.filter((p) => p.stock < p.min).length
  return (
    <>
      <div className="hero">
        <small>¡Buen día!</small>
        <h1>{BUSINESS_NAME}</h1>
        <p>Resumen de hoy</p>
      </div>
      <div className="stats">
        <StatCard label="Ventas de hoy" value={money(summary.salesToday)} />
        <StatCard label="Ganancia" value={money(summary.profitToday)} tone="green" />
        <StatCard label="Ventas realizadas" value={summary.salesCount} tone="blue" />
        <StatCard label="Stock bajo" value={`${low} productos`} tone="orange" />
      </div>
      <h2 className="section-label">Accesos rápidos</h2>
      <MenuGrid go={go} skip={['home']} />
      <h2 className="section-label">Últimas ventas</h2>
      <Card>
        {sales.slice(0, 3).map((s) => (
          <div className="row" key={s.id}>
            <div><strong>Venta #{s.id}</strong><small>{s.time} · {s.items} artículos</small></div>
            <strong>{money(s.total)}</strong>
          </div>
        ))}
      </Card>
    </>
  )
}
