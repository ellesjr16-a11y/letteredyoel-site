// Step 1 of signing in to the admin page: send the editor to GitHub.
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) return new Response('Sign-in is not set up yet: GITHUB_CLIENT_ID is missing.', { status: 500 });
  const origin = new URL(request.url).origin;
  const state = crypto.randomUUID();
  const url = new URL('https://github.com/login/oauth/authorize');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', `${origin}/api/decap/callback`);
  url.searchParams.set('scope', process.env.GITHUB_SCOPE || 'public_repo');
  url.searchParams.set('state', state);
  const res = NextResponse.redirect(url);
  res.cookies.set('decap_oauth_state', state, { httpOnly: true, secure: origin.startsWith('https'), sameSite: 'lax', path: '/api/decap', maxAge: 600 });
  return res;
}
