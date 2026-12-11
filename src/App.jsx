import { useState } from 'react'
import BottomNav from './components/BottomNav'
import { SECTIONS } from './data/sections'
import Home from './pages/Home'
import Cash from './pages/Cash'
import Scan from './pages/Scan'
import Products from './pages/Products'
import Barcodes from './pages/Barcodes'
import Inventory from './pages/Inventory'
import Sales from './pages/Sales'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import More from './pages/More'

const PAGES = {
  home: Home, cash: Cash, scan: Scan, products: Products, barcodes: Barcodes,
  inventory: Inventory, sales: Sales, reports: Reports, settings: Settings, more: More,
}

export default function App() {
  const [current, setCurrent] = useState('home')
  const Page = PAGES[current]
  const title = SECTIONS.find((s) => s.id === current)?.label || 'Menú'

  const go = (id) => {
    setCurrent(id)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="app">
      <header className="topbar">
        {current !== 'home' && current !== 'more' ? (
          <button className="back" onClick={() => go('home')} aria-label="Volver al inicio">←</button>
        ) : null}
        <span className="brand">MI CODE</span>
        <span className="topbar__title">{title}</span>
      </header>
      <main className="content">
        <Page go={go} />
      </main>
      <BottomNav current={current} go={go} />
    </div>
  )
}
