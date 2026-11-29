import { readFile } from 'node:fs/promises';

export const paidGameDirectory = 'worker/paid-games';
export const previewSession = 'local-game-preview';
const api = 'http://127.0.0.1:18791';

/* Serve only synthetic preview sessions. The Worker tests exercise real auth. */
export async function mockPaidGame(route, origin, status = 200) {
  const url = new URL(route.request().url());
  const match = /^\/games\/([a-z0-9-]+\.js)$/.exec(url.pathname);
  if (url.origin !== api || !match) return false;
  const cors = {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'GET',
    'access-control-allow-headers': 'Authorization',
  };
  if (route.request().method() === 'OPTIONS') {
    await route.fulfill({ status: 204, headers: cors });
    return true;
  }
  if (route.request().headers().authorization !== `Bearer ${previewSession}`) status = 401;
  if (status !== 200) {
    const error = { 401: 'signed_out', 403: 'needs_plan' }[status] || 'server';
    await route.fulfill({ status, headers: cors, json: { ok: false, error } });
    return true;
  }
  const body = await readFile(new URL(`../${paidGameDirectory}/${match[1]}`, import.meta.url));
  await route.fulfill({ headers: cors, contentType: 'text/javascript', body });
  return true;
}
