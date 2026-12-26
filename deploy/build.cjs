// Cloudflare Pages: node deploy/build.cjs -> dist. Always consume the GitHub release.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, data) => fs.writeFileSync(path.join(out, file), data);
const digest = data => createHash('sha256').update(data).digest('hex');
const folders = 'ar-SA da-DK de-DE en-US es-ES fil-PH fr-FR id-ID it-IT ja-JP ko-KR nb-NO nl-NL pl-PL pt-BR ru-RU sv-SE th-TH tr-TR vi-VN zh-CN'.split(' ');
function gamePage(html, version) {
  if (html.includes("const p='lrs:'") || !html.includes('const linkCode=') ||
      !html.includes('function joinFromLink(')) throw Error('Expected live game, not a sandbox or unrelated page');
  // Keep the original media paths so old callers continue to work. A different
  // recording set gets a fresh browser/CDN cache key, even for the same name.
  const clips = html.match(/\+('\.mp3')/g);
  if (clips?.length !== 3) throw Error('Review audio URL constructors before publishing');
  html = html.replaceAll("+'.mp3'", "+'.mp3?v=" + version + "'");
  html = html.replace("Couldn't load the recording. Check the audio folder.", "Recording unavailable. Tap the speaker to retry.");
  const script = html.split('<script>')[1]?.split('</script>')[0];
  if (!script) throw Error('Missing game script');
  new Function(script);
  const transfer = read('deploy/menu.js');
  new Function(transfer);
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Language Rush',
    url: 'https://languagerush.com/',
    image: 'https://languagerush.com/preview/home.jpg',
    description: 'Free browser language game across 20 languages with 6,000 native-style audio clips. Play daily challenges, Guess the Language, The Impostor, Mystery Word, and shareable Ghost Duels.',
    genre: ['Quiz', 'Educational', 'Language Game'],
    playMode: ['SinglePlayer', 'MultiPlayer'],
    applicationCategory: 'Game',
    operatingSystem: 'Web Browser',
    offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}
  }).replace(/</g, '\\u003c');
  const noscript = '<noscript><div style="max-width:560px;margin:24px auto;padding:18px;font:16px/1.5 system-ui,sans-serif;color:#fff9ed;background:#30245c;border:3px solid #1a1338;border-radius:12px"><h1>Language Rush</h1><p>Test your ears across 20 languages with free daily challenges, Guess the Language, The Impostor, Mystery Word, and shareable Ghost Duels. Enable JavaScript to play.</p></div></noscript>';
  const canonical = html.includes('rel="canonical"') ? '' : '<link rel="canonical" href="https://languagerush.com/">';
  return html.replace('</head>', () => canonical + '<script type="application/ld+json">' + jsonLd + '</script></head>')
    .replace('</body>', () => noscript + '<script>\n'+transfer+'\n</script></body>');
}
function build() {
  const source = read('index.html');
  const hash = createHash('sha256');
  let count = 0;
  for (const dir of [...folders, 'announcer','cats']) {
    const expected = dir==='cats' ? ['meow1','meow2','purr'] :
      Array.from({length:dir==='announcer'?14:300}, (_,i)=>i);
    for (const name of expected) {
      const file = 'audio/'+dir+'/'+name+'.mp3';
      const data = fs.readFileSync(path.join(root,file));
      if (data.length < 128 || !(data.toString('ascii',0,3)==='ID3' ||
          (data[0]===255 && (data[1]&224)===224))) throw Error('Invalid MP3: '+file);
      hash.update(file).update(data);
      count++;
    }
  }
  const version = hash.digest('hex').slice(0,16);
  const page = gamePage(source, version);
  fs.mkdirSync(out,{recursive:true});
  for (const dir of ['audio','transfer','preview','impostor','guess']) {
    fs.cpSync(path.join(root,dir),path.join(out,dir),{recursive:true});
  }
  // One file of texts for each display language. The page asks for them by name, and the name changes with the texts.
  const texts = Object.values(JSON.parse(source.match(/const files=(\{"[^}]*\})/)?.[1] || '{}'));
  fs.rmSync(path.join(out,'lang'),{recursive:true,force:true});
  if (texts.length) fs.mkdirSync(path.join(out,'lang'));
  for (const file of texts) {
    const code = read(file);
    if (!/^lang\/[a-z]{2,3}-[0-9a-f]{10}\.js$/.test(file) || !file.includes('-'+digest(code).slice(0,10))) throw Error('Wrong language file: '+file);
    new Function(code);
    write(file, code);
  }
  write('index.html', page);
  // The first preview picture. Chats that showed it before still point here.
  fs.copyFileSync(path.join(root,'preview.jpg'),path.join(out,'preview.jpg'));
  fs.copyFileSync(path.join(root,'robots.txt'),path.join(out,'robots.txt'));
  fs.copyFileSync(path.join(root,'sitemap.xml'),path.join(out,'sitemap.xml'));
  write('_headers',read('deploy/headers.txt'));
  write('_redirects',read('deploy/redirects.txt'));
  write('404.html','<!doctype html><meta charset="utf-8"><title>Language Rush</title><p>Page unavailable. <a href="/">Play Language Rush</a></p>');
  // Preview only: no server code, and recordings that Safari accepts on pages.dev.
  write('index.html', page.replace('</head>', () => read('preview-only/start.html') + '</head>'));
  write('audio-worker.js', read('preview-only/audio-worker.js'));
  write('version.json',JSON.stringify({commit:process.env.CF_PAGES_COMMIT_SHA || 'local',game:digest(source),audio:version,count}));
  console.log('Verified '+count+' MP3s and '+texts.length+' language files. Audio '+version+'. Input '+digest(source));
}
if (require.main===module) build();
module.exports={gamePage};
