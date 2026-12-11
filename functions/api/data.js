// Cloudflare Pages Function: GET/PUT shared budget data in KV.
// Bindings needed: KV namespace "BUDGET_KV", env var "SYNC_KEY" (shared passcode).
export async function onRequest({ request, env }) {
  const key = request.headers.get("x-sync-key") || "";
  if (!env.SYNC_KEY || key !== env.SYNC_KEY) return new Response("Unauthorized", { status: 401 });
  if (!env.BUDGET_KV) return new Response("KV not bound", { status: 500 });
  if (request.method === "GET") {
    const data = await env.BUDGET_KV.get("state");
    return new Response(data || "null", { headers: { "content-type": "application/json" } });
  }
  if (request.method === "PUT") {
    const body = await request.text();
    if (body.length > 5_000_000) return new Response("Too large", { status: 413 });
    try { JSON.parse(body); } catch { return new Response("Bad JSON", { status: 400 }); }
    await env.BUDGET_KV.put("state", body);
    return new Response("ok");
  }
  return new Response("Method not allowed", { status: 405 });
}
