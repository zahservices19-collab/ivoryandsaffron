// Vercel Function: receives contact-form messages and forwards them to the inbox.
// The forwarding URL is read from the CONTACT_WEBHOOK_URL environment variable (never stored in the repo).
// That URL is a Zapier catch hook that emails zahservices19@gmail.com.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const name = String(body?.name || '').trim().slice(0, 200);
  const email = String(body?.email || '').trim().slice(0, 200);
  const message = String(body?.message || '').trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    res.status(400).json({ ok: false, error: 'Please fill in name, a valid email and a message.' });
    return;
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    console.error('CONTACT_WEBHOOK_URL is not set; contact message not forwarded');
    res.status(500).json({ ok: false, error: 'Sorry, the message could not be sent. Please try again later.' });
    return;
  }

  try {
    const forward = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, submittedAt: new Date().toISOString() }),
    });
    if (!forward.ok) throw new Error(`webhook responded ${forward.status}`);
    console.log('contact message forwarded', { length: message.length });
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('contact forwarding failed', err);
    res.status(502).json({ ok: false, error: 'Sorry, the message could not be sent. Please try again later.' });
  }
}
