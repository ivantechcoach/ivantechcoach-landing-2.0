/**
 * Límite de peticiones en memoria (ventana deslizante) por clave.
 * Best-effort: en serverless cada instancia mantiene su propio contador,
 * así que frena ráfagas y bots simples pero no sustituye a un límite
 * distribuido (p. ej. Vercel WAF Rate Limiting).
 */
const hits = new Map<string, number[]>()
const MAX_KEYS = 5000

export function isRateLimited(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > MAX_KEYS) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= windowMs)) hits.delete(k)
    }
  }
  return false
}

export function clientIp(headers: Headers): string {
  return headers.get('x-real-ip') ?? headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
}
