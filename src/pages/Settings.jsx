import { BUSINESS_NAME, CURRENCY } from '../data/sampleData'
import { PageTitle, Card } from '../components/UI'

const items = [
  ['🏪', 'Nombre del negocio', BUSINESS_NAME],
  ['💱', 'Moneda', CURRENCY],
  ['🌐', 'Idioma', 'Español'],
  ['🔔', 'Alertas de stock bajo', 'Activadas'],
  ['ℹ️', 'Versión', 'MI CODE 0.1.1 (Fase 1)'],
]

export default function Settings() {
  return (
    <>
      <PageTitle icon="⚙️" title="Configuración" subtitle="Ajustes de tu negocio" />
      <Card>
        {items.map(([icon, label, value]) => (
          <div className="row" key={label}>
            <strong>{icon} {label}</strong>
            <small>{value}</small>
          </div>
        ))}
      </Card>
    </>
  )
}
