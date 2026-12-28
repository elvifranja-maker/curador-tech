import type { APIContext } from 'astro';

export async function POST(context: APIContext): Promise<Response> {
  const url = new URL(context.request.url);
  const add = url.searchParams.get('add');
  const clear = url.searchParams.get('clear');

  return new Response(JSON.stringify({ ok: true, add, clear }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}