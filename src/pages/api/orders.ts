import type { APIContext } from 'astro';

interface Pedido {
  nombre: string;
  telefono: string;
  correo: string;
  departamento: string;
  direccion: string;
  pago: string;
  items: Array<{ slug: string; nombre: string; cantidad: number; precio: number }>;
  subtotal: number;
  envio: number;
  total: number;
}

export async function POST(context: APIContext): Promise<Response> {
  try {
    const body = (await context.request.json()) as Pedido;

    if (!body.nombre || !body.telefono || !body.correo || !body.items?.length) {
      return new Response(JSON.stringify({ ok: false, error: 'Faltan campos obligatorios' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const pedidoId = 'CT-' + Date.now().toString(36).toUpperCase();

    console.log('Pedido recibido (simulacion):', pedidoId, body);

    return new Response(JSON.stringify({
      ok: true,
      pedidoId,
      mensaje: 'Pedido registrado en modo simulacion. Se contactara por WhatsApp.',
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Cuerpo invalido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}