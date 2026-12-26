// Only known, persistent game keys may cross origins. Room seats stay in the current tab.
const RushSave = (() => {
  const keys = new Set(('wr-name wordrush-mastery-21 wr-mix wr-languages wr-daily wr-daily-stats '+
    'wr-ghosts wr-own-ghosts wr-mochi wr-start wr-b16 wr-day wr-mini wr-guess wr-sfx wr-cats '+
    'wr-sky wr-passport wr-island wr-social wr-rivals wr-ux wr-lab-guess wr-speaks wr-ui').split(' '));
  const defaults = {
    'wr-start':{fresh:true},
    'wr-passport':{ready:true,stamps:{},hat:null,hats:[],ach:[],days:0,last:0,played:0,wins:0,perfect:0,whisker:0,combo:0,party:0,ghost:0,rivals:[]},
    'wr-island':{wins:0,matches:0,base:0,days:0,lastDay:0,heard:[],have:[],seen:[],told:[]}
  };
  const maxBytes = 6*1024*1024;
  const invalid = () => { throw Error('This is not a supported Language Rush backup.'); };
  // Nicknames are at most 14 characters and may hold "<3". Anything longer with brackets is not from the game.
  const markup = text => text.length>14 && /[<>]/.test(text);
  function read(storage) {
    const data = {};
    for (const k of keys) {
      const value = storage.getItem(k);
      if (value !== null) data[k] = value;
    }
    return data;
  }
  function hasProgress(data) {
    // Choosing a language is not progress, so it never blocks bringing a save over.
    return Object.entries(data).some(([k,v])=>k!=='wr-ui' && k!=='wr-speaks' && v !== JSON.stringify(defaults[k]));
  }
  function pack(storage) {
    return JSON.stringify({format:'LanguageRush/1',created:new Date().toISOString(),data:read(storage)});
  }
  function unpack(raw) {
    if (typeof raw !== 'string' || raw.length>maxBytes) invalid();
    const obj = JSON.parse(raw);
    if (obj?.format!=='LanguageRush/1'||!obj.data||typeof obj.data!=='object'||Array.isArray(obj.data)) invalid();
    for (const [k,v] of Object.entries(obj.data)) {
      if (!keys.has(k) || typeof v!=='string') invalid();
      if (k==='wr-name') {
        if (v.length>32 || /[\u0000-\u001f]/.test(v)) invalid();
        continue;
      }
      // The display language is the only value that is a plain text: a short code such as "es".
      if (k==='wr-ui') {
        if (!/^"[a-z]{2,3}(-[A-Za-z]{2,4})?"$/.test(v)) invalid();
        continue;
      }
      const parsed = JSON.parse(v,(name,val)=>{
        if (['__proto__','prototype','constructor'].includes(name) ||
            (typeof val==='string' && markup(val)) || markup(name)) invalid();
        return val;
      });
      if (!parsed || typeof parsed!=='object') invalid();
    }
    if (!hasProgress(obj.data)) throw Error('No saved game progress found in this browser.');
    return obj.data;
  }
  // replace: the player chose to swap a save that is already here, after getting a backup of it.
  function restore(storage,raw,replace=false) {
    const next = unpack(raw), old = read(storage);
    if (hasProgress(old)) {
      if (JSON.stringify(old)===JSON.stringify(next)) return 'same';
      if (!replace) throw Error('This browser already has a different save. Nothing was replaced. Keep both backups and use an empty browser profile to restore.');
    }
    const changed = [];
    const put = (k,v) => v===undefined ? storage.removeItem(k) : storage.setItem(k,v);
    const wanted = replace ? [...new Set([...Object.keys(old),...Object.keys(next)])] : Object.keys(next);
    try {
      // Removals first, so a replaced save cannot run out of room.
      for (const k of wanted.sort((a,b)=>Number(a in next)-Number(b in next))) {
        if (storage.getItem(k)!==(old[k]??null)) throw Error('A different tab changed this save. Close other game tabs and retry.');
        changed.push(k);
        put(k,next[k]);
        if (storage.getItem(k)!==(next[k]??null)) throw Error('Storage unavailable.');
      }
    } catch (error) {
      for (const k of changed.reverse()) {
        if (storage.getItem(k)===(next[k]??null)) put(k,old[k]);
      }
      throw error;
    }
    return 'saved';
  }
  return {keys,defaults,read,pack,unpack,restore,hasProgress,maxBytes};
})();
if (typeof module!=='undefined') module.exports=RushSave;
