// Run after the release script. Never intercept a room, replay, ladder or challenge.
(() => {
  const settings = document.getElementById('sound');
  settings?.addEventListener('click', () => {
    const box = document.getElementById('popup');
    if (!box?.open || box.querySelector('[data-transfer]')) return;
    const a = document.createElement('a');
    a.dataset.transfer = '1';
    a.href = '/transfer/';
    a.textContent = 'Transfer or back up progress';
    a.style.cssText = 'display:block;color:#68f4cf;padding:.6rem;font-weight:bold';
    box.append(a);
  });
  if (location.hostname !== 'languagerush.com' || location.hash || !document.querySelector('.home')) return;
  try {
    if (localStorage.getItem('lr-transfer-seen') || localStorage.getItem('wr-day') ||
        localStorage.getItem('wr-guess') || localStorage.getItem('wr-mini') ||
        localStorage.getItem('wr-languages')) return;
  } catch { return; }
  const home = document.querySelector('.home');
  const note = document.createElement('div');
  note.style.cssText = 'font: bold .83rem system-ui; padding:.25rem; color:white';
  note.innerHTML = '<a style="color:inherit" href="/transfer/">Played on GitHub? Bring your progress over</a> <button type="button" aria-label="Dismiss transfer notice" style="color:inherit;padding:.45rem">×</button>';
  note.querySelector('button').onclick = () => {
    note.remove();
    try { localStorage.setItem('lr-transfer-seen','1'); } catch {}
  };
  home.append(note);
})();
