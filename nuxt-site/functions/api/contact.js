// Cloudflare Pages Function for POST /api/contact (same checks as the Vercel function in api/contact.js).
// Forwards to the Zapier catch hook in the CONTACT_WEBHOOK_URL environment variable, which emails zahservices19@gmail.com.
const reply = (status, body) => Response.json(body, { status });
const FAILED = { ok: false, error: 'Sorry, the message could not be sent. Please try again later.' };

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  const name = String(body?.name || '').trim().slice(0, 200);
  const email = String(body?.email || '').trim().slice(0, 200);
  const message = String(body?.message || '').trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    return reply(400, { ok: false, error: 'Please fill in name, a valid email and a message.' });
  }
  if (!env.CONTACT_WEBHOOK_URL) {
    console.error('CONTACT_WEBHOOK_URL is not set; contact message not forwarded');
    return reply(500, FAILED);
  }
  try {
    const forward = await fetch(env.CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, submittedAt: new Date().toISOString() }),
    });
    if (!forward.ok) throw new Error(`webhook responded ${forward.status}`);
    return reply(200, { ok: true });
  } catch (err) {
    console.error('contact forwarding failed', err);
    return reply(502, FAILED);
  }
}
