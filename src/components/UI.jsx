export function PageTitle({ icon, title, subtitle }) {
  return (
    <div className="page-title">
      <span className="page-title__icon">{icon}</span>
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  )
}

export function Card({ children, className = '' }) {
  return <section className={`card ${className}`}>{children}</section>
}

export function StatCard({ label, value, tone = 'teal' }) {
  return (
    <div className={`stat stat--${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export function ComingSoon({ children = 'Disponible en una próxima fase' }) {
  return <button className="btn btn--ghost" disabled>{children}</button>
}
