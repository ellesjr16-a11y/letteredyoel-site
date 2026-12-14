// Step 2 of signing in: GitHub sends the editor back here; hand the token to the admin page only.
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

function reply(origin: string, status: 'success' | 'error', content: object) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><meta charset="utf-8"><title>Signing in…</title><body><p>Signing in…</p><script>
(function () {
  var origin = ${JSON.stringify(origin)};
  var message = ${JSON.stringify(message)};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(message, origin);
    window.removeEventListener('message', receive, false);
  }
  window.addEventListener('message', receive, false);
  window.opener && window.opener.postMessage('authorizing:github', origin);
})();
</script></body>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const jar = await cookies();
  const expected = jar.get('decap_oauth_state')?.value;
  jar.delete('decap_oauth_state');
  const code = url.searchParams.get('code');
  if (!code || !expected || url.searchParams.get('state') !== expected) {
    return reply(origin, 'error', { message: 'Sign-in could not be verified. Please try again.' });
  }
  const r = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { accept: 'application/json', 'content-type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${origin}/api/decap/callback`,
    }),
  });
  const data = (await r.json().catch(() => ({}))) as { access_token?: string; error_description?: string };
  if (!data.access_token) return reply(origin, 'error', { message: data.error_description || 'GitHub did not return a sign-in token.' });
  return reply(origin, 'success', { token: data.access_token, provider: 'github' });
}
