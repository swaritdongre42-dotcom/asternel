// Public form endpoint only. Email credentials remain on the Vercel server.
export async function submitSupportRequest(payload) {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'support', ...payload }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: 'rejected', status: res.status };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
