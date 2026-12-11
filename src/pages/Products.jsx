import { useState } from 'react'
import { products, money } from '../data/sampleData'
import { PageTitle, Card, ComingSoon } from '../components/UI'

export default function Products() {
  const [q, setQ] = useState('')
  const list = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <PageTitle icon="📦" title="Productos" subtitle={`${products.length} productos registrados`} />
      <input className="input" placeholder="🔍 Buscar producto..." value={q} onChange={(e) => setQ(e.target.value)} />
      <Card>
        {list.map((p) => (
          <div className="row" key={p.id}>
            <div><strong>{p.icon} {p.name}</strong><small>Código: {p.code}</small></div>
            <div className="right"><strong>{money(p.price)}</strong><small>Stock: {p.stock}</small></div>
          </div>
        ))}
        {list.length === 0 && <p className="muted">No se encontraron productos.</p>}
      </Card>
      <ComingSoon>+ Agregar producto</ComingSoon>
    </>
  )
}
