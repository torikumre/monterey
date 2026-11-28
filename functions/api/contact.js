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

const LOGO = 'https://montereybay.ai/assets/montereybay-ai-horizontal.png';
const FONT = "Montserrat,'Helvetica Neue',Arial,sans-serif";

export function welcomeHtml(first, topic, logo = LOGO) {
  const step = (n, title, body) => `<tr><td valign="top" style="width:58px;padding:0 0 22px"><div style="display:inline-block;font:700 26px/1 ${FONT};color:${PURPLE};padding-bottom:6px;border-bottom:3px solid ${BLUE}">${n}</div></td>
<td valign="top" style="padding:0 0 22px"><div style="font:700 16px/1.35 ${FONT};color:${NAVY};margin:2px 0 4px">${title}</div><div style="font:15px/1.6 ${FONT};color:#3d4a5c">${body}</div></td></tr>`;
  return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,600;0,700;1,300&display=swap" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:#F4F6F8">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F6F8"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:${NAVY};padding:15px 28px;font:700 11px/1 ${FONT};letter-spacing:.14em;color:#ffffff"><span style="white-space:nowrap"><span style="color:${BLUE}">&#9679;</span>&nbsp; NOTE RECEIVED</span> &nbsp;&nbsp;<span style="white-space:nowrap"><span style="color:${BLUE}">&#9679;</span>&nbsp; EST. JULY 2025</span></td></tr>
<tr><td style="padding:30px 28px 6px"><img src="${logo}" width="230" alt="montereybay.ai" style="display:block;width:230px;max-width:70%;height:auto;border:0"></td></tr>
<tr><td style="padding:22px 28px 0">
<h1 style="margin:0 0 14px;font:700 32px/1.15 ${FONT};color:${NAVY}">Welcome in, <span style="background:#E6E2FF;padding:0 6px;border-radius:4px">${first}.</span></h1>
<p style="margin:0 0 28px;font:16px/1.65 ${FONT};color:#3d4a5c">Thank you for reaching out to Monterey Bay AI. Your note${topic ? ` about <b style="color:${NAVY}">${topic}</b>` : ''} landed with us. Here's what happens next.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${step('01', 'We read your note', 'A real person, not a bot. Every note, every time.')}
${step('02', 'We write back soon', 'Like humans do. If you asked a question, you get a real answer.')}
${step('03', 'We find your way in', 'A workshop, a ChatGPT and Chill night, the Stamp, or just a good conversation.')}
</table></td></tr>
<tr><td style="padding:8px 28px 30px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${NAVY};border-radius:14px"><tr><td style="padding:24px 24px 26px">
<div style="font:700 11px/1 ${FONT};letter-spacing:.18em;color:${BLUE};margin:0 0 10px">RATHER TALK NOW?</div>
<div style="font:600 22px/1.2 ${FONT};color:#ffffff;margin:0 0 18px">Call or text us<span style="color:${PURPLE}">.</span></div>
<a href="tel:+18319177749" style="display:inline-block;background:${BLUE};color:${NAVY};font:700 16px/1 ${FONT};text-decoration:none;padding:15px 22px;border-radius:999px">(831) 917-7749</a>
</td></tr></table></td></tr>
<tr><td style="border-top:1px solid #E2E6EB;padding:24px 28px 28px">
<div style="font:600 18px/1.3 ${FONT};color:${NAVY}">Use AI to speed up,<br><span style="color:#6FA8E6">so you can slow down</span><span style="color:${PURPLE}">.</span></div>
<div style="font:13px/1.6 ${FONT};color:${GRAY};margin:10px 0 16px">Monterey Bay AI &middot; Ethical AI, taught by humans &middot; <a href="https://montereybay.ai" style="color:${GRAY}">montereybay.ai</a></div>
<div style="font:600 10px/1 ${FONT};letter-spacing:.42em;color:${GRAY}">HUMAN AGAIN</div>
</td></tr></table></td></tr></table></body></html>`;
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
    const first = name.split(' ')[0];
    await send(env.RESEND_API_KEY, {
      from: FROM,
      to: [email],
      reply_to: TO,
      subject: `Welcome in, ${first}. Your note made it to us.`,
      html: welcomeHtml(esc(first), topic === 'Just saying hi' ? '' : esc(topic)),
      text: `Welcome in, ${first}.\n\nThank you for reaching out to Monterey Bay AI. Your note${topic === 'Just saying hi' ? '' : ' about ' + topic} landed with us. Here's what happens next:\n\n01  We read your note. A real person, not a bot. Every note, every time.\n02  We write back soon. Like humans do. If you asked a question, you get a real answer.\n03  We find your way in. A workshop, a ChatGPT and Chill night, the Stamp, or just a good conversation.\n\nRather talk now? Call or text (831) 917-7749.\n\nUse AI to speed up, so you can slow down.\nMonterey Bay AI · Ethical AI, taught by humans · montereybay.ai\nHUMAN AGAIN`
    });
  } catch (err) { console.error(err); }

  return reply(request, 200, { ok: true });
}
