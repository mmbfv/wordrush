(() => {
  'use strict';
  const old = 'https://mmbfv.github.io', target = 'https://languagerush.com';
  const source = location.origin===old && location.pathname.startsWith('/wordrush/transfer/');
  const live = location.origin===target;
  const el=id=>document.getElementById(id);
  const say=text=>{el('message').textContent=text};
  let sender=null, pending=null, replacing=false;
  if (self!==top) {document.querySelector('main').remove();return;}
  function report(e) {
    if (e instanceof SyntaxError) say('The file is damaged or incomplete.');
    else if (e.name==='QuotaExceededError'||e.name==='SecurityError') say('Browser storage is full or disabled. Keep your backup and try another browser profile.');
    else say(e.message);
  }
  function offer(raw) {
    pending=null;el('confirm').hidden=true;
    try {
      const data=RushSave.unpack(raw);
      const current=RushSave.read(localStorage);
      if (RushSave.hasProgress(current)) {
        if (JSON.stringify(current)===JSON.stringify(data)) return say('This progress is already here. You are all set.');
        pending=raw;replacing=true;
        say('There is already different progress in this browser, and the two cannot be combined. Replacing it downloads a backup of the current one first.');
        el('confirm').textContent='Back up and replace';
        el('confirm').hidden=false;
        return;
      }
      pending=raw;replacing=false;
      el('confirm').textContent='Restore progress';
      const passport=JSON.parse(data['wr-passport']||'{}');
      const stats=Number.isInteger(passport.played)?' Matches recorded: '+passport.played+'.':'';
      say('Backup ready.'+stats+' Restore it in this browser?');
      el('confirm').hidden=false;
    } catch(e) {report(e)}
  }
  function download(raw,name) {
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
    a.download=name+'-'+new Date().toISOString().slice(0,10)+'.json';
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  el('backup').onclick=()=>{
    try {
      const raw=RushSave.pack(localStorage);
      if(!RushSave.hasProgress(RushSave.read(localStorage))) return say('No progress found here. Use the same browser and site you played on.');
      download(raw,'language-rush');
      say('Keep the downloaded file private. Your original save is unchanged.');
    } catch(e) {report(e)}
  };
  if(source) {
    el('title').textContent='Your GitHub progress';
    el('intro').textContent='Make a copy of your streaks, passport, island and settings. The original stays in this browser.';
    if(window.opener) {
      el('send').hidden=false;
      el('send').onclick=()=>{
        try {
          if(!window.opener||window.opener.closed) return say('Reopen this page from LanguageRush.com or download a backup.');
          const raw=RushSave.pack(localStorage);
          RushSave.unpack(raw);
          window.opener.postMessage({type:'lr-save-v1',raw},target);
          say('Return to the LanguageRush.com tab to confirm the copy. If it did not arrive, use Download backup.');
        } catch(e) {report(e)}
      };
    } else say('Download your backup here, then choose the file on the new site.');
    return;
  }
  if(live) {
    el('receive').hidden=false;
    el('receive').onclick=()=>{
      sender=window.open(old+'/wordrush/transfer/','_blank');
      say(sender?'Send a copy from the GitHub tab, then return here.':'Allow the GitHub tab to open, or restore a downloaded backup.');
    };
    window.addEventListener('message',e=>{
      if(e.origin!==old || !sender || e.source!==sender || e.data?.type!=='lr-save-v1') return;
      sender=null;offer(e.data.raw);
    });
  } else {
    el('title').textContent='Local backup';
    el('intro').textContent='Preview only. This copy is separate from the live game. Use test saves here.';
  }
  el('choose').hidden=false;
  el('choose').onclick=()=>el('file').click();
  el('file').onchange=async e=>{
    const file=e.target.files[0];e.target.value='';
    if(!file) return;
    pending=null;el('confirm').hidden=true;
    if(file.size>RushSave.maxBytes) return say('This file is too large.');
    try {offer(await file.text())}catch(error){report(error)}
  };
  el('confirm').onclick=()=>{
    if(!pending) return;
    try {
      if(replacing) download(RushSave.pack(localStorage),'language-rush-replaced');
      RushSave.restore(localStorage,pending,replacing);
      pending=null;replacing=false;
      el('confirm').hidden=el('choose').hidden=el('receive').hidden=true;
      el('back').textContent='Play with my progress';
      say('Progress restored. Reopen any other game tabs before playing.');
      try {localStorage.setItem('lr-transfer-seen','1')}catch{}
    } catch(e){report(e)}
  };
})();
