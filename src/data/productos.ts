export type DeliveryType = 'local' | 'sourcing';
export type Badge = 'top' | 'buscado' | 'verificado';

export interface Producto {
  slug: string;
  nombre: string;
  categoria: string;
  precio: number;
  imagen: string;
  entrega: DeliveryType;
  entregaTexto: string;
  diasEstimado: string;
  badge: Badge[];
  fuente: string;
  confianza: 'alta' | 'media' | 'baja';
  garantiaDias: number;
  voltaje: string;
  enchufe: string;
  certificaciones: string[];
  ficha: Record<string, string>;
  pros: string[];
  contras: string[];
  descripcion: string;
  stock: number;
  destacado?: boolean;
}

export const PRODUCTOS: Producto[] = [
  {
    slug: 'audifonos-tws-pro-curador',
    nombre: 'Audifonos Inalambricos TWS Pro',
    categoria: 'Audio',
    precio: 89.90,
    imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    entrega: 'local',
    entregaTexto: 'Stock en Lima',
    diasEstimado: '1-3 dias habiles',
    badge: ['top', 'verificado'],
    fuente: 'AliExpress (vendedor verificado)',
    confianza: 'alta',
    garantiaDias: 90,
    voltaje: 'Bateria interna (estuche de carga USB-C)',
    enchufe: 'USB-C',
    certificaciones: ['CE', 'RoHS'],
    ficha: {
      'Conectividad': 'Bluetooth 5.3',
      'Autonomia': 'Hasta 7 h (audifono) / 28 h con estuche',
      'Cancelacion': 'Pasiva de ruido',
      'Microfono': 'Integrado con reduccion de ruido',
      'Resistencia': 'IPX4 (resistente al sudor)',
    },
    pros: ['Emparejamiento rapido con Android e iOS', 'Autonomia real validada', 'Incluye estuche de carga'],
    contras: ['No tiene cancelacion activa de ruido', 'El microfono se siente en entornos ruidosos'],
    descripcion: 'Audifonos TWS para uso diario, movilidad y estudio.',
    stock: 42,
    destacado: true,
  },
  {
    slug: 'power-bank-20000-curador',
    nombre: 'Power Bank 20.000 mAh Carga Rapida',
    categoria: 'Audio y movilidad',
    precio: 119.00,
    imagen: 'https://images.unsplash.com/photo-1591063232198-3db62dbb87e4?q=80&w=800&auto=format&fit=crop',
    entrega: 'local',
    entregaTexto: 'Stock en Lima',
    diasEstimado: '1-3 dias habiles',
    badge: ['top'],
    fuente: 'AliExpress (marca reconocida)',
    confianza: 'alta',
    garantiaDias: 180,
    voltaje: 'Entrada/salida USB-C PD 20 W',
    enchufe: 'USB-C',
    certificaciones: ['CE', 'FCC', 'RoHS'],
    ficha: {
      'Capacidad': '20.000 mAh (74 Wh)',
      'Salidas': '2x USB-A + 1x USB-C PD',
      'Protecciones': 'Sobrecarga, cortocircuito, sobrecalentamiento',
    },
    pros: ['Certificaciones de seguridad verificadas', 'Carga rapida para telefonos y tablets', 'Ideal para viajes'],
    contras: ['Tamano y peso notables', 'La carga completa tarda ~5-6 h'],
    descripcion: 'Bateria externa de alta capacidad con protecciones de seguridad.',
    stock: 27,
    destacado: true,
  },
  {
    slug: 'cargador-rapido-65w-curador',
    nombre: 'Cargador GaN 65W Multi-puerto',
    categoria: 'Cargadores',
    precio: 79.90,
    imagen: 'https://images.unsplash.com/photo-1602661309530-237246079e66?q=80&w=800&auto=format&fit=crop',
    entrega: 'local',
    entregaTexto: 'Stock en Lima',
    diasEstimado: '1-3 dias habiles',
    badge: ['verificado'],
    fuente: 'AliExpress (vendedor verificado)',
    confianza: 'alta',
    garantiaDias: 120,
    voltaje: '100-240 V ~ 50/60 Hz (compatible Peru 220 V)',
    enchufe: 'Tipo A (2 pines plano) — incluye adaptador tipo C/B',
    certificaciones: ['CE', 'FCC', 'RoHS'],
    ficha: {
      'Tecnologia': 'GaN (nitruro de galio), disipacion eficiente',
      'Potencia total': '65 W',
      'Puertos': '2x USB-C PD + 1x USB-A',
      'Protocolos': 'PD 3.0, QC 3.0, PPS',
    },
    pros: ['Carga laptop, tablet y telefono al mismo tiempo', 'Tecnologia GaN: menos calor', 'Voltaje universal compatible con Peru'],
    contras: ['Cable no incluido', 'El adaptador de enchufe se vende por separado si no trae tipo C'],
    descripcion: 'Cargador rapido GaN de 65 W con múltiples puertos. Voltaje universal 100-240 V.',
    stock: 38,
  },
  {
    slug: 'teclado-mecanico-led-curador',
    nombre: 'Teclado Mecanico LED 60%',
    categoria: 'Setup y gaming',
    precio: 149.00,
    imagen: 'https://images.unsplash.com/photo-1587829741301-ca70b04f143f?q=80&w=800&auto=format&fit=crop',
    entrega: 'local',
    entregaTexto: 'Stock en Lima',
    diasEstimado: '1-3 dias habiles',
    badge: ['mas-buscado'],
    fuente: 'AliExpress (marca perifericos)',
    confianza: 'alta',
    garantiaDias: 90,
    voltaje: 'USB-C alimentado',
    enchufe: 'Cable USB-C desmontable',
    certificaciones: ['CE', 'RoHS'],
    ficha: {
      'Formato': '60% (61 teclas), sin teclado numerico',
      'Switches': 'Lineales rojos (suaves y silenciosos)',
      'Retroiluminacion': 'LED RGB con varios modos',
      'Conectividad': 'Cable USB-C',
    },
    pros: ['Tamano compacto, mas espacio en el escritorio', 'Switches mecanicos con buen tacto', 'Iluminacion personalizable'],
    contras: ['Carece de teclado numerico', 'Cable no es inalambrico'],
    descripcion: 'Teclado mecanico compacto 60% para home office y gaming.',
    stock: 22,
  },
  {
    slug: 'camara-wifi-seguridad-curador',
    nombre: 'Camara de Seguridad Wi-Fi Interior con Vision Nocturna',
    categoria: 'Hogar inteligente',
    precio: 119.00,
    imagen: 'https://images.unsplash.com/photo-1557813513-f591317bfba7?q=80&w=800&auto=format&fit=crop',
    entrega: 'local',
    entregaTexto: 'Stock en Lima',
    diasEstimado: '1-3 dias habiles',
    badge: ['verificado'],
    fuente: 'AliExpress (marca de seguridad)',
    confianza: 'alta',
    garantiaDias: 90,
    voltaje: '100-240 V con adaptador de corriente incluido',
    enchufe: 'Tipo A/C (adaptador para Peru incluido)',
    certificaciones: ['CE', 'FCC', 'RoHS'],
    ficha: {
      'Resolucion': '1080p Full HD',
      'Vision nocturna': 'Infrarrojos hasta 10 m',
      'Deteccion': 'Movimiento con notificaciones push',
      'Almacenamiento': 'Tarjeta microSD (hasta 128 GB) y/o nube',
      'Conectividad': 'Wi-Fi 2.4 GHz',
    },
    pros: ['Instalacion sencilla, solo requiere Wi-Fi y toma de corriente', 'Notificaciones de movimiento al celular', 'Vision nocturna para monitoreo 24/7'],
    contras: ['Solo Wi-Fi 2.4 GHz (no 5 GHz)', 'La suscripcion a nube es opcional y de pago'],
    descripcion: 'Camara Wi-Fi interior 1080p con vision nocturna y deteccion de movimiento.',
    stock: 18,
  },
];

export const CATEGORIAS = [
  { clave: 'todos', label: 'Todos los productos' },
  { clave: 'Audio', label: 'Audio y movilidad' },
  { clave: 'Cargadores', label: 'Cargadores' },
  { clave: 'Setup y gaming', label: 'Setup y gaming' },
  { clave: 'Hogar inteligente', label: 'Hogar inteligente' },
];