export const DEPARTAMENTOS = [
  'Lima', 'Arequipa', 'La Libertad', 'Piura', 'Cusco', 'Junin',
  'Lambayeque', 'Ica', 'Callao', 'Cajamarca', 'San Martin', 'Puno', 'Tacna', 'Otros'
] as const;

export const METODOS_PAGO = [
  { clave: 'yape', label: 'Yape', icono: '🟨' },
  { clave: 'plin', label: 'Plin', icono: '🔵' },
  { clave: 'tarjeta', label: 'Tarjeta de credito/debito', icono: '💳' },
  { clave: 'transferencia', label: 'Transferencia bancaria', icono: '🏦' },
] as const;

export function validarEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validarTelefono(tel: string): boolean {
  const d = tel.replace(/\s/g, '');
  return /^(\+51\s?)?9\d{8}$/.test(d);
}