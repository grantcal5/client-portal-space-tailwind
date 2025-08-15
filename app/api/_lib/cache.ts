
const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

async function upstashFetch(path: string, init?: RequestInit) {
  if (!url || !token) return null;
  const res = await fetch(`${url}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) return null;
  return res.json();
}

export async function cacheGet<T=any>(key: string): Promise<T|null> {
  const res = await upstashFetch(`/get/${encodeURIComponent(key)}`);
  if (!res || res.result === None || res.result === "nil") return null as any;
  try { return JSON.parse(res.result); } catch { return null as any; }
}

export async function cacheSet(key: string, value: any, ttlSeconds = 60) {
  const body = JSON.stringify(value);
  await upstashFetch(`/set/${encodeURIComponent(key)}/${encodeURIComponent(body)}`);
  await upstashFetch(`/expire/${encodeURIComponent(key)}/${ttlSeconds}`);
}
