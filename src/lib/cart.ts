const STORAGE_KEY = 'curador_cart_v1';

export interface ItemCarrito {
  producto: any;
  cantidad: number;
}

function leer(): ItemCarrito[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function guardar(items: ItemCarrito[]): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent('curador:cart-change', { detail: { items } }));
}

export function obtenerCarrito(): ItemCarrito[] {
  return leer();
}

export function agregarAlCarrito(producto: any, cantidad = 1): ItemCarrito[] {
  const items = leer();
  const existente = items.find((i) => i.producto.slug === producto.slug);
  if (existente) {
    existente.cantidad += cantidad;
  } else {
    items.push({ producto, cantidad });
  }
  guardar(items);
  return items;
}

export function quitarDelCarrito(slug: string): ItemCarrito[] {
  const items = leer().filter((i) => i.producto.slug !== slug);
  guardar(items);
  return items;
}

export function cambiarCantidad(slug: string, cantidad: number): ItemCarrito[] {
  const items = leer();
  const item = items.find((i) => i.producto.slug === slug);
  if (!item) return items;
  if (cantidad <= 0) {
    return quitarDelCarrito(slug);
  }
  item.cantidad = cantidad;
  guardar(items);
  return items;
}

export function vaciarCarrito(): void {
  guardar([]);
}

export function subtotalCarrito(items: ItemCarrito[]): number {
  return items.reduce((acc, i) => acc + i.producto.precio * i.cantidad, 0);
}

export function totalItems(items: ItemCarrito[]): number {
  return items.reduce((acc, i) => acc + i.cantidad, 0);
}