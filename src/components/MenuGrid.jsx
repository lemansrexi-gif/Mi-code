import { SECTIONS } from '../data/sections'

export default function MenuGrid({ go, skip = [] }) {
  return (
    <div className="menu-grid">
      {SECTIONS.filter((s) => !skip.includes(s.id)).map((s) => (
        <button key={s.id} className="menu-item" onClick={() => go(s.id)}>
          <span className="menu-item__icon">{s.icon}</span>
          <span>{s.short || s.label}</span>
        </button>
      ))}
    </div>
  )
}
