// POST /api/tally {event, source, game}: adds one to a daily total. Called by tally.js only after explicit opt-in consent.
// Saves the day, the approved link tag, the event and the game. No IP address, no browser details, no ID, no time of day.
const events = ['visit', 'start1', 'start', 'finish1', 'finish'];
const games = ['impostor', 'words', 'where', 'mystery', 'typed', 'guess', 'guess-more', 'practice', 'duel', 'ghost', 'party'];
const approvedSources = new Set([
  'none', 'friend', 'other',
  'tiktok', 'youtube', 'shorts', 'reels', 'instagram', 'x', 'threads', 'bluesky', 'facebook',
  'tea', 'dog', 'danish', 'japanese', 'impostor', 'guess',
  'tiktok-tea', 'tiktok-dog', 'tiktok-japanese', 'tiktok-danish',
  'reels-tea', 'reels-dog', 'reels-japanese', 'reels-danish',
  'shorts-tea', 'shorts-dog', 'shorts-japanese', 'shorts-danish',
  'playlin', 'dailyguessinggames', 'dailygamesatlas', 'puzzled', 'directory',
  'reddit', 'gamedevjs', 'hackernews', 'discord', 'newsletter', 'press',
  'esn', 'university', 'event',
  'creator', 'oranje', 'p1wiwi', 'aljohn', 'talkiekorean', 'dajamory', 'kenryan', 'acrosslanguages',
  'test'
]);
const robots = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit/i;
const answer = status => new Response(null, {status, headers: {'Cache-Control': 'no-store'}});
export const danishDay = (date = new Date()) => new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Copenhagen', year: 'numeric', month: '2-digit', day: '2-digit'}).format(date);

export async function onRequestPost({request, env}) {
  // Only the game's own pages may count. This stops other sites, not someone who fakes the header on purpose.
  let from;
  try { from = new URL(request.headers.get('Origin')).host; } catch { return answer(403); }
  if (from !== new URL(request.url).host) return answer(403);
  if (Number(request.headers.get('Content-Length')) > 200) return answer(413);
  let hit;
  try { hit = JSON.parse(await request.text()); } catch { return answer(400); }
  const {event, source, game} = hit || {};
  if (!events.includes(event) || (event === 'visit' ? game !== '' : !games.includes(game)) ||
      typeof source !== 'string' || !approvedSources.has(source)) return answer(400);
  if (robots.test(request.headers.get('User-Agent') || 'bot')) return answer(204);
  if (!env.DB) return answer(503);
  try {
    const day = danishDay();
    // Nearly always the row is there already, and this is one read and one write.
    const old = await env.DB.prepare('UPDATE tally SET n = n + 1 WHERE day = ?1 AND source = ?2 AND event = ?3 AND game = ?4')
      .bind(day, source, event, game).run();
    if (!old.meta.changes) await env.DB.prepare(`INSERT INTO tally (day, source, event, game, n)
      VALUES (?1, ?2, ?3, ?4, 1)
      ON CONFLICT (day, source, event, game) DO UPDATE SET n = n + 1`).bind(day, source, event, game).run();
    return answer(204);
  } catch (e) {
    // For example when the free daily limit is used up. The game never looks at the answer.
    console.error('tally', e.message);
    return answer(503);
  }
}
