// Cloudflare Worker: серверная проверка токена Turnstile.
// Деплой: wrangler deploy cloudflare/turnstile-worker.js --name reveal-turnstile
// Секрет: wrangler secret put TURNSTILE_SECRET
// Переменные: TURNSTILE_SECRET (обязательно), EXPECTED_HOSTNAME, EXPECTED_ACTION.

const ALLOWED_ORIGINS = [
  'https://revealvisuals.fun',
  'https://www.revealvisuals.fun',
  'http://localhost:4173',
  'http://127.0.0.1:4173'
];

function cors(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...cors(origin)
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors(origin) });
    }

    if (request.method !== 'POST') {
      return json({ success: false, error: 'method' }, 405, origin);
    }

    if (!env.TURNSTILE_SECRET) {
      return json({ success: false, error: 'not_configured' }, 500, origin);
    }

    let token = '';
    try {
      const body = await request.json();
      token = typeof body.token === 'string' ? body.token : '';
    } catch {
      return json({ success: false, error: 'bad_json' }, 400, origin);
    }

    if (!token || token.length > 2048) {
      return json({ success: false, error: 'missing_token' }, 400, origin);
    }

    const form = new FormData();
    form.append('secret', env.TURNSTILE_SECRET);
    form.append('response', token);
    const ip = request.headers.get('CF-Connecting-IP');
    if (ip) form.append('remoteip', ip);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form
    });

    if (!res.ok) {
      return json({ success: false, error: 'siteverify_unreachable' }, 502, origin);
    }

    const data = await res.json();
    const expectedHost = env.EXPECTED_HOSTNAME || 'revealvisuals.fun';
    const expectedAction = env.EXPECTED_ACTION || 'site-entry';

    const hostOk = !data.hostname || data.hostname === expectedHost;
    const actionOk = !data.action || data.action === expectedAction;

    if (data.success !== true || !hostOk || !actionOk) {
      return json({
        success: false,
        error: 'rejected',
        codes: data['error-codes'] || []
      }, 403, origin);
    }

    return json({ success: true }, 200, origin);
  }
};
