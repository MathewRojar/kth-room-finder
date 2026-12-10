// Optional AI backend for KTH Room Finder (Cloudflare Worker, free tier).
// Keeps your Anthropic API key secret: the website calls this worker, the worker calls Claude.
// Setup: see README.md. Add your key as a secret named ANTHROPIC_API_KEY.

const ALLOWED_ORIGIN = "*"; // after publishing, replace with e.g. "https://yourname.github.io"

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "content-type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response("POST only", { status: 405, headers: cors });

    let body;
    try { body = await request.json(); } catch { return new Response("Bad JSON", { status: 400, headers: cors }); }
    const question = String(body.question || "").slice(0, 300);
    const start = String(body.start || "tbana").slice(0, 40);
    const rooms = JSON.stringify(Array.isArray(body.rooms) ? body.rooms.slice(0, 20) : []).slice(0, 12000);
    if (!question) return new Response("Missing question", { status: 400, headers: cors });

    // The website's own search picks up to 20 candidate rooms from all 430; Claude chooses and explains.
    const system =
      "You are a friendly KTH campus wayfinding helper inside a map app that knows all student rooms on KTH Campus. " +
      "A search already picked these candidate rooms for the question: " + rooms + ". " +
      "Start points: tbana (T-bana Tekniska högskolan), lib (KTH Library), me (the user's location). Current start: " + start + ". " +
      'Reply ONLY with JSON: {"room": the id of the best matching candidate or null, "start": a start id if the question names one, else null, ' +
      '"reply": "1-2 short friendly sentences in the same language as the question, using only the facts given; ' +
      'mention building, floor and entrance when relevant; if nothing fits, say so and suggest searching by room code"}';

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-haiku-5-5",
        max_tokens: 300,
        system,
        messages: [{ role: "user", content: question }],
      }),
    });
    if (!res.ok) return new Response("AI error", { status: 502, headers: cors });

    const data = await res.json();
    const text = (data.content || []).map(c => c.text || "").join("");
    let out;
    try { out = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)); }
    catch { out = { room: null, start: null, reply: text.slice(0, 300) }; }

    return new Response(JSON.stringify(out), { headers: { ...cors, "content-type": "application/json" } });
  },
};
