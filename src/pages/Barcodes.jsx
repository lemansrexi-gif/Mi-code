import { useState } from 'react'
import { PageTitle, Card, ComingSoon } from '../components/UI'

const widths = [3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1]

export default function Barcodes() {
  const [name, setName] = useState('')
  const [code, setCode] = useState('7501000999')
  return (
    <>
      <PageTitle icon="🏷️" title="Crear códigos de barras" subtitle="Para productos que no traen código" />
      <Card>
        <label className="label">Nombre del producto</label>
        <input className="input" placeholder="Ej: Queso fresco" value={name} onChange={(e) => setName(e.target.value)} />
        <label className="label">Número de código</label>
        <input className="input" inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value)} />
      </Card>
      <Card className="barcode-preview">
        <small>Vista previa (ejemplo)</small>
        <div className="bars">
          {widths.map((w, i) => (
            <span key={i} style={{ width: w * 2, background: i % 2 === 0 ? '#111' : 'transparent' }} />
          ))}
        </div>
        <strong>{code || '—'}</strong>
        <small>{name || 'Nombre del producto'}</small>
      </Card>
      <ComingSoon>Generar e imprimir</ComingSoon>
    </>
  )
}
