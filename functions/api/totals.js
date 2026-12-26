// GET /api/totals?days=30 with "Authorization: Bearer <STATS_KEY>": the totals for the private page at /stats/.
import {danishDay} from './tally.js';
const json = (status, data) => new Response(JSON.stringify(data), {status, headers: {'Content-Type': 'application/json', 'Cache-Control': 'no-store'}});
const digest = async text => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));

export async function onRequestGet({request, env}) {
  if (!env.STATS_KEY || !env.DB) return json(503, {error: 'The counter is not set up yet.'});
  // Compared as hashes and to the end, so the time it takes says nothing about the key.
  const [a, b] = await Promise.all([digest(request.headers.get('Authorization') || ''), digest('Bearer ' + env.STATS_KEY)]);
  if (a.reduce((diff, v, i) => diff | v ^ b[i], 0)) return json(401, {error: 'That key is not right.'});
  const days = Math.min(400, Math.max(1, parseInt(new URL(request.url).searchParams.get('days')) || 30));
  const today = danishDay(), first = new Date(Date.parse(today) - (days - 1) * 864e5).toISOString().slice(0, 10);
  try {
    const {results} = await env.DB.prepare('SELECT day, source, event, game, n FROM tally WHERE day >= ? ORDER BY day').bind(first).all();
    return json(200, {today, days, rows: results});
  } catch (e) {
    console.error('totals', e.message);
    return json(503, {error: 'The totals could not be read. If today’s free limit is used up, they are back after midnight UTC.'});
  }
}
