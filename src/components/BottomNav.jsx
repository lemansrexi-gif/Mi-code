import { SECTIONS, NAV_ITEMS } from '../data/sections'

export default function BottomNav({ current, go }) {
  const items = NAV_ITEMS.map((id) => SECTIONS.find((s) => s.id === id))
  const inMore = !NAV_ITEMS.includes(current)
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {items.map((s) => (
        <button
          key={s.id}
          className={current === s.id ? 'active' : ''}
          onClick={() => go(s.id)}
        >
          <span>{s.icon}</span>
          <small>{s.short || s.label}</small>
        </button>
      ))}
      <button className={inMore ? 'active' : ''} onClick={() => go('more')}>
        <span>☰</span>
        <small>Más</small>
      </button>
    </nav>
  )
}
