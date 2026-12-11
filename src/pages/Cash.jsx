import { useState } from 'react'
import { products, money } from '../data/sampleData'
import { PageTitle, Card, ComingSoon } from '../components/UI'

export default function Cash() {
  const [cart, setCart] = useState({})
  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0)

  return (
    <>
      <PageTitle icon="🧾" title="Caja registradora" subtitle="Toca un producto para agregarlo" />
      <Card>
        {products.map((p) => (
          <button className="row row--button" key={p.id} onClick={() => add(p.id)}>
            <div>
              <strong>{p.icon} {p.name}</strong>
              <small>{money(p.price)}</small>
            </div>
            <span className="pill">{cart[p.id] ? `x${cart[p.id]}` : '+'}</span>
          </button>
        ))}
      </Card>
      <div className="total-bar">
        <div><small>{count} artículos</small><strong>{money(total)}</strong></div>
        <div className="actions">
          <button className="btn btn--ghost-light" onClick={() => setCart({})}>Limpiar</button>
          <ComingSoon>Cobrar</ComingSoon>
        </div>
      </div>
    </>
  )
}
