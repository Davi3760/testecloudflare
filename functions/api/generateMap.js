export async function onRequestPost(context) {
  const body = await context.request.json().catch(() => ({}));
  const seed = body.seed ?? Date.now();

  // Troque isso pela sua lógica real
  const width = 40, height = 30;
  const grid = Array.from({ length: height }, () =>
    Array.from({ length: width }, () => Math.floor(Math.random() * 10))
  );

  return new Response(JSON.stringify({ ok: true, seed, width, height, grid, objects: [] }), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
