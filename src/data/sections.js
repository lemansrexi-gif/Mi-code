export const SECTIONS = [
  { id: 'home', label: 'Inicio', icon: '🏠' },
  { id: 'cash', label: 'Caja registradora', short: 'Caja', icon: '🧾' },
  { id: 'scan', label: 'Escanear códigos', short: 'Escanear', icon: '📷' },
  { id: 'products', label: 'Productos', icon: '📦' },
  { id: 'barcodes', label: 'Crear códigos de barras', short: 'Códigos', icon: '🏷️' },
  { id: 'inventory', label: 'Inventario', icon: '📋' },
  { id: 'sales', label: 'Ventas', icon: '💵' },
  { id: 'reports', label: 'Ganancias y reportes', short: 'Reportes', icon: '📈' },
  { id: 'settings', label: 'Configuración', icon: '⚙️' },
]

// Accesos fijos de la barra inferior (el resto está en "Más")
export const NAV_ITEMS = ['home', 'cash', 'products', 'sales']
