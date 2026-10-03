// Integration boundary: support requests. The frontend validates; the backend must validate again,
// rate-limit, and store/forward. Never send secrets from here. The endpoint is public configuration.
const ENDPOINT = import.meta.env.VITE_SUPPORT_ENDPOINT;

export async function submitSupportRequest(payload) {
  if (!ENDPOINT) return { ok: false, reason: 'not-connected' };
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    return res.ok ? { ok: true } : { ok: false, reason: 'rejected', status: res.status };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
