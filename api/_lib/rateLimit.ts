
type KeyParts = { ip?: string; email?: string };
const URL_BASE = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

export async function rateLimit(key: KeyParts, limit = 5, windowSec = 600) {
  if (!URL_BASE || !TOKEN) return { allowed: true, remaining: limit, reset: windowSec };
  const composed = `ml:${key.ip || "na"}:${(key.email || "").toLowerCase()}`;
  const headers = { Authorization: `Bearer ${TOKEN}` };
  const enc = encodeURIComponent;
  const getRes = await fetch(`${URL_BASE}/incr/${enc(composed)}`, { headers });
  const getJson = await getRes.json();
  const count = Number(getJson.result || 0);
  if (count === 1) await fetch(`${URL_BASE}/expire/${enc(composed)}/${windowSec}`, { headers });
  const allowed = count <= limit;
  return { allowed, remaining: Math.max(0, limit - count), reset: windowSec };
}
