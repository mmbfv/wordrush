// Checks of transfer/save.js with pretend storage: node deploy/transfer-tests.cjs
const S=require('../transfer/save.js'),assert=require('assert');
const mk=(o={},limit=1e9)=>{const m=new Map(Object.entries(o));return{getItem:k=>m.has(k)?m.get(k):null,setItem(k,v){let n=0;for(const [a,b] of m)if(a!==k)n+=b.length;if(n+v.length>limit){const e=Error('q');e.name='QuotaExceededError';throw e}m.set(k,v)},removeItem:k=>m.delete(k),all:()=>Object.fromEntries(m)}};
const rival=JSON.stringify({list:[{name:'<3 Ann',w:1,l:0,t:0,run:1,hat:null,last:[]}]});
let src=mk({'wr-name':'<3 Ann','wr-rivals':rival,'wr-day':'{"a":1}','other':'x'}),raw=S.pack(src),dst=mk();
assert.equal(S.restore(dst,raw),'saved');assert.equal(dst.getItem('wr-rivals'),rival);assert.equal(dst.getItem('other'),null);
assert.equal(S.restore(dst,raw),'same');
const busy=mk({'wr-day':'{"b":2}'});assert.throws(()=>S.restore(busy,raw),/different save/);assert.deepEqual(busy.all(),{'wr-day':'{"b":2}'});
{const o={'wr-day':'{"b":2}','wr-guess':'{"c":3}','other':'x'},m=mk(o);assert.equal(S.restore(m,raw,true),'saved');assert.equal(m.getItem('wr-guess'),null);assert.equal(m.getItem('wr-day'),'{"a":1}');assert.equal(m.getItem('other'),'x');
const f=mk(o,45);assert.throws(()=>S.restore(f,raw,true));assert.deepEqual(f.all(),o)}
const d={'wr-start':JSON.stringify(S.defaults['wr-start'])},small=mk(d,60);assert.throws(()=>S.restore(small,raw));assert.deepEqual(small.all(),d);
for(const v of ['{"a":"<img src=x onerror=1>"}','{"<img src=x onerror=1>":1}','{"constructor":1}','3','"x"'])assert.throws(()=>S.unpack(JSON.stringify({format:'LanguageRush/1',data:{'wr-social':v}})),v);
assert.throws(()=>S.unpack(JSON.stringify({format:'LanguageRush/1',data:{}})),/No saved/);
// A picked display language travels along, is checked, and never counts as progress.
{const save=mk({'wr-day':'{"a":1}','wr-ui':'"es"','wr-speaks':'{"list":[8],"home":8}'}),to=mk();assert.equal(S.restore(to,S.pack(save)),'saved');assert.deepEqual(to.all(),save.all());
const chose=mk({'wr-ui':'"da"','wr-speaks':'{"list":[9],"home":9}'});assert.throws(()=>S.unpack(S.pack(chose)),/No saved/);assert.equal(S.restore(chose,raw),'saved');assert.equal(chose.getItem('wr-ui'),'"da"');
for(const v of ['"<b>"','es','"english"','{"a":1}','""'])assert.throws(()=>S.unpack(JSON.stringify({format:'LanguageRush/1',data:{'wr-day':'{"a":1}','wr-ui':v}})),/not a supported/,v)}
console.log('unit ok');
