// Cloudflare Pages Function: POST /api/contact
// Sends contact-form notes to Monterey Bay AI through Resend, and a warm confirmation back to the sender.
// Requires a secret named RESEND_API_KEY (Cloudflare > Workers & Pages > this project > Settings > Variables and Secrets).

const TO = 'info@montereybay.ai';
const FROM = 'Monterey Bay AI <hello@montereybay.ai>';
const TOPICS = ['Learning AI for me or my team', 'Hosting a workshop or ChatGPT and Chill', 'The Ethical AI Stamp', 'Press or a podcast', 'Just saying hi'];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n) => String(s ?? '').trim().slice(0, n);

function reply(request, status, data) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  if (wantsJson) return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
  const to = data.ok ? '/contact/?sent=1#say-hi' : '/contact/?error=1#say-hi';
  return Response.redirect(new URL(to, request.url).toString(), 303);
}

async function send(apiKey, payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return res.json();
}

const NAVY = '#0A1A2F', BLUE = '#A9CFF7', PURPLE = '#9A8CFF', GRAY = '#647184';

function shell(inner) {
  return `<div style="background:#F4F6F8;padding:28px 12px"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;font-family:Montserrat,Arial,sans-serif;color:${NAVY}">
<div style="background:${NAVY};padding:22px 28px"><span style="font:300 22px Montserrat,Arial,sans-serif;color:#fff">montereybay</span><span style="font:700 22px Montserrat,Arial,sans-serif;color:${PURPLE}">.ai</span></div>
<div style="padding:28px">${inner}</div>
<div style="padding:18px 28px;border-top:1px solid #E2E6EB;font:600 11px Arial;letter-spacing:.3em;color:${GRAY}">HUMAN AGAIN</div></div></div>`;
}

export async function onRequestPost({ request, env }) {
  let form;
  try { form = await request.formData(); } catch { return reply(request, 400, { ok: false, error: 'Something went sideways. Please try again.' }); }

  // Spam checks: the hidden field must stay empty, and a human takes more than 2 seconds
  if (form.get('company')) return reply(request, 200, { ok: true });
  const started = Number(form.get('started') || 0);
  if (started && Date.now() - started < 2000) return reply(request, 200, { ok: true });

  const name = clip(form.get('name'), 120);
  const email = clip(form.get('email'), 200);
  const topicIn = clip(form.get('topic'), 80);
  const topic = TOPICS.includes(topicIn) ? topicIn : 'Just saying hi';
  const message = clip(form.get('message'), 4000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(request, 422, { ok: false, error: 'Please add your name and an email we can write back to.' });
  }
  if (!env.RESEND_API_KEY) return reply(request, 500, { ok: false, error: 'Our inbox is not hooked up yet. Please email info@montereybay.ai.' });

  const rows = [['Name', name], ['Email', email], ['About', topic], ['Note', message || '(no message)']];
  const table = rows.map(([k, v]) => `<tr><td style="padding:8px 16px 8px 0;color:${GRAY};font:600 11px Arial;text-transform:uppercase;letter-spacing:.12em;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:8px 0;font:15px/1.55 Arial;color:${NAVY};white-space:pre-wrap">${esc(v)}</td></tr>`).join('');

  try {
    await send(env.RESEND_API_KEY, {
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `New note from ${name}: ${topic}`,
      html: shell(`<p style="margin:0 0 4px;font:600 11px Arial;letter-spacing:.14em;text-transform:uppercase;color:${GRAY}">montereybay.ai contact form</p>
<h1 style="margin:0 0 18px;font:700 24px Montserrat,Arial,sans-serif;color:${NAVY}">Someone new <span style="color:${PURPLE}">said hi</span></h1>
<table style="border-collapse:collapse">${table}</table>
<p style="margin:22px 0 0;font:13px Arial;color:${GRAY}">Hit reply to write back to ${esc(name)} directly.</p>`),
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n')
    });
  } catch (err) {
    console.error(err);
    return reply(request, 502, { ok: false, error: 'Our inbox did not catch that one. Please try again, or email info@montereybay.ai.' });
  }

  // Warm confirmation to the sender (never blocks the note if it fails)
  try {
    const first = esc(name.split(' ')[0]);
    await send(env.RESEND_API_KEY, {
      from: FROM,
      to: [email],
      reply_to: TO,
      subject: 'Welcome in. Your note made it to us.',
      html: shell(`<h1 style="margin:0 0 14px;font:600 26px/1.25 Montserrat,Arial,sans-serif;color:${NAVY}">Hi ${first}, <span style="color:${PURPLE}">welcome in.</span></h1>
<p style="margin:0 0 14px;font:16px/1.65 Arial;color:${NAVY}">Thank you for reaching out to Monterey Bay AI. Your note landed with us, and a real person reads every single one. We will write back soon, like humans do.</p>
<p style="margin:0 0 22px;font:16px/1.65 Arial;color:${NAVY}">Whatever brought you here, you are in the right place. There are no silly questions in this community.</p>
<p style="margin:0;font:600 20px/1.3 Montserrat,Arial,sans-serif;color:${NAVY}">Learn the tool.<br><span style="color:${BLUE}">Then go outside</span><span style="color:${PURPLE}">.</span></p>
<p style="margin:22px 0 0;font:14px/1.6 Arial;color:${GRAY}">Monterey Bay AI · montereybay.ai · @montereybay.ai<br>(831) 917-7749</p>`),
      text: `Hi ${name.split(' ')[0]}, welcome in.\n\nThank you for reaching out to Monterey Bay AI. Your note landed with us, and a real person reads every single one. We will write back soon, like humans do.\n\nWhatever brought you here, you are in the right place. There are no silly questions in this community.\n\nLearn the tool. Then go outside.\n\nMonterey Bay AI · montereybay.ai · @montereybay.ai\n(831) 917-7749\nHUMAN AGAIN`
    });
  } catch (err) { console.error(err); }

  return reply(request, 200, { ok: true });
}
