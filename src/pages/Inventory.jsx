import { products } from '../data/sampleData'
import { PageTitle, Card } from '../components/UI'

export default function Inventory() {
  const low = products.filter((p) => p.stock < p.min).length
  return (
    <>
      <PageTitle icon="📋" title="Inventario" subtitle={`${low} productos con stock bajo`} />
      <Card>
        {products.map((p) => {
          const isLow = p.stock < p.min
          const pct = Math.min(100, (p.stock / (p.min * 3)) * 100)
          return (
            <div className="inv" key={p.id}>
              <div className="row row--plain">
                <strong>{p.icon} {p.name}</strong>
                <span className={`badge ${isLow ? 'badge--warn' : 'badge--ok'}`}>{isLow ? 'Stock bajo' : 'Bien'}</span>
              </div>
              <div className="progress"><div style={{ width: `${pct}%` }} className={isLow ? 'warn' : ''} /></div>
              <small>{p.stock} unidades · mínimo {p.min}</small>
            </div>
          )
        })}
      </Card>
    </>
  )
}
