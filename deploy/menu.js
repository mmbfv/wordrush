// Run after the release script. Never intercept a room, replay, ladder or challenge.
(() => {
  // The game sets the page's language. English is the fallback.
  const say = {
    es: ['Transferir o guardar una copia de tu progreso', '¿Jugabas en GitHub? Trae tu progreso', 'Cerrar el aviso'],
    da: ['Overfør eller sikkerhedskopiér dine fremskridt', 'Har du spillet på GitHub? Tag dine fremskridt med', 'Luk beskeden'],
    pt: ['Transferir ou salvar uma cópia do seu progresso', 'Jogava no GitHub? Traga seu progresso', 'Fechar aviso'],
    fr: ['Transférer ou sauvegarder ta progression', 'Tu jouais sur GitHub ? Récupère ta progression', 'Fermer le message'],
    it: ['Trasferisci o salva i tuoi progressi', 'Giocavi su GitHub? Porta qui i tuoi progressi', 'Chiudi l’avviso'],
    de: ['Fortschritt übertragen oder sichern', 'Schon auf GitHub gespielt? Nimm deinen Fortschritt mit', 'Hinweis schließen'],
    nl: ['Voortgang overzetten of bewaren', 'Gespeeld op GitHub? Neem je voortgang mee', 'Melding sluiten'],
    sv: ['Flytta eller säkerhetskopiera dina framsteg', 'Spelat på GitHub? Ta med dina framsteg', 'Stäng meddelandet'],
    nb: ['Overfør eller sikkerhetskopier framgangen din', 'Spilt på GitHub? Ta med framgangen din', 'Lukk meldingen'],
    pl: ['Przenieś lub zapisz kopię postępów', 'Grasz od czasów GitHuba? Przenieś swoje postępy', 'Zamknij powiadomienie'],
    ru: ['Перенести или сохранить прогресс', 'Есть игра на GitHub? Перенеси свой прогресс', 'Закрыть сообщение'],
    tr: ['İlerlemeni taşı veya yedekle', 'GitHub’da oynadın mı? İlerlemeni buraya taşı', 'Bildirimi kapat'],
    id: ['Pindahkan atau cadangkan kemajuanmu', 'Pernah main di GitHub? Bawa kemajuanmu ke sini', 'Tutup pemberitahuan'],
    vi: ['Chuyển hoặc sao lưu tiến trình', 'Từng chơi trên GitHub? Mang tiến trình của bạn sang đây', 'Đóng thông báo'],
    th: ['ย้ายหรือสำรองความคืบหน้า', 'เคยเล่นบน GitHub ใช่ไหม ย้ายความคืบหน้ามาที่นี่', 'ปิดข้อความ'],
    fil: ['Ilipat o i-backup ang progreso mo', 'Naglaro ka ba sa GitHub? Dalhin dito ang progreso mo', 'Isara ang paalala'],
    zh: ['转移或备份你的进度', '在 GitHub 上玩过？把进度带过来', '关闭提示'],
    ja: ['進み具合を引き継ぐ・保存する', 'GitHubで遊んでいましたか？進み具合を引き継げます', 'お知らせを閉じる'],
    ko: ['진행 상황 옮기기 또는 백업하기', 'GitHub에서 플레이했나요? 진행 상황을 가져오세요', '알림 닫기'],
    ar: ['انقل تقدّمك أو احفظ نسخة منه', 'هل لعبت على GitHub؟ انقل تقدّمك إلى هنا', 'إغلاق الإشعار']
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
