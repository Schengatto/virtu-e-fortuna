// Scrive sw.js: elenco di tutti i file del gioco, versione e impronta. Uso: node tools/sw.js [cartella]
const fs=require('fs'),path=require('path'),crypto=require('crypto');process.chdir(process.argv[2]||path.join(__dirname,'..'));
const giu=d=>fs.readdirSync(d,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1).flatMap(f=>f.isDirectory()?giu(d+'/'+f.name):[d+'/'+f.name]);
const F=['index.html','fonts.css','manifest.webmanifest','privacy.html','note-legali.html',...['fonts','lib','icons','js','js-en'].flatMap(giu)].filter(f=>!/social\.jpg$/.test(f));
const h=crypto.createHash('sha1');for(const f of F)h.update(f).update(fs.readFileSync(f));
const N=fs.readFileSync('js/data.js','utf8').match(/const VER = '(\d+\.\d+\.\d+)'/)[1];
fs.writeFileSync('sw.js',`// Generato da tools/sw.js: non modificare a mano
const V='bec-${h.digest('hex').slice(0,10)}',N='${N}',F=${JSON.stringify(['./',...F])};
// si installa solo se arrivano tutti i file, così la copia sul dispositivo è sempre completa. La prima volta parte subito, poi aspetta il giocatore
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>{if(!self.registration.active)return self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bec-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='vai')self.skipWaiting();else if(e.data==='versione')e.ports[0]?.postMessage(N)});
// prima la copia sul dispositivo, tutta della stessa versione. La rete serve per ciò che non c'è e per versione.txt
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\\/versione\\.txt$/.test(u.pathname))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
`);
console.log('sw.js',N,F.length+1,'file');
