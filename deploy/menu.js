// Run after the release script. Never intercept a room, replay, ladder or challenge.
(() => {
  // The game sets the page's language. English is the fallback.
  const say = {
    es: ['Transferir o guardar una copia de tu progreso', '¿Jugabas en GitHub? Trae tu progreso', 'Cerrar el aviso'],
    da: ['Overfør eller sikkerhedskopiér dine fremskridt', 'Har du spillet på GitHub? Tag dine fremskridt med', 'Luk beskeden']
  }[document.documentElement.lang] || ['Transfer or back up progress', 'Played on GitHub? Bring your progress over', 'Dismiss transfer notice'];
  const settings = document.getElementById('sound');
  settings?.addEventListener('click', () => {
    const box = document.getElementById('popup');
    if (!box?.open || box.querySelector('[data-transfer]')) return;
    const a = document.createElement('a');
    a.dataset.transfer = '1';
    a.href = '/transfer/';
    a.textContent = say[0];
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
  note.innerHTML = '<a style="color:inherit" href="/transfer/">' + say[1] + '</a> <button type="button" aria-label="' + say[2] + '" style="color:inherit;padding:.45rem">×</button>';
  note.querySelector('button').onclick = () => {
    note.remove();
    try { localStorage.setItem('lr-transfer-seen','1'); } catch {}
  };
  home.append(note);
})();
