// Vercel Function: receives contact-form messages.
// Validates the input and returns a result. Forwarding to an inbox is added once an address is chosen.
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
  console.log('contact message received', { email, length: message.length });
  res.status(200).json({ ok: true });
}
