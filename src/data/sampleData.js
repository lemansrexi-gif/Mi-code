// Datos de ejemplo (Fase 1). Se reemplazarán por datos reales en fases futuras.
export const CURRENCY = 'C$'
export const BUSINESS_NAME = 'Mi negocio'

export const products = [
  { id: 1, name: 'Arroz 1 kg', code: '7501000111', price: 28, cost: 22, stock: 48, min: 15, icon: '🍚' },
  { id: 2, name: 'Frijoles 1 lb', code: '7501000222', price: 25, cost: 19, stock: 8, min: 12, icon: '🫘' },
  { id: 3, name: 'Aceite 900 ml', code: '7501000333', price: 95, cost: 78, stock: 20, min: 6, icon: '🛢️' },
  { id: 4, name: 'Gaseosa 600 ml', code: '7501000444', price: 25, cost: 18, stock: 35, min: 12, icon: '🥤' },
  { id: 5, name: 'Pan dulce', code: '7501000555', price: 5, cost: 3, stock: 5, min: 10, icon: '🥖' },
  { id: 6, name: 'Leche 1 L', code: '7501000666', price: 38, cost: 30, stock: 24, min: 10, icon: '🥛' },
  { id: 7, name: 'Huevos (unidad)', code: '7501000777', price: 6, cost: 4.5, stock: 90, min: 30, icon: '🥚' },
  { id: 8, name: 'Jabón de barra', code: '7501000888', price: 15, cost: 11, stock: 14, min: 8, icon: '🧼' },
]

export const sales = [
  { id: 1043, time: '10:42 a. m.', items: 4, total: 215, method: 'Efectivo' },
  { id: 1042, time: '10:15 a. m.', items: 2, total: 60, method: 'Efectivo' },
  { id: 1041, time: '9:50 a. m.', items: 7, total: 410, method: 'Tarjeta' },
  { id: 1040, time: '9:20 a. m.', items: 1, total: 25, method: 'Efectivo' },
  { id: 1039, time: '8:45 a. m.', items: 3, total: 145, method: 'Efectivo' },
]

export const weekly = [
  { day: 'Lun', total: 1600 },
  { day: 'Mar', total: 1250 },
  { day: 'Mié', total: 1900 },
  { day: 'Jue', total: 1500 },
  { day: 'Vie', total: 2400 },
  { day: 'Sáb', total: 3000 },
  { day: 'Dom', total: 2100 },
]

export const summary = {
  salesToday: 855,
  profitToday: 260,
  salesCount: 5,
}

export const money = (n) => `${CURRENCY} ${n.toFixed(2)}`
