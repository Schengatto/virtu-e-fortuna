// Scrive sw.js: elenco di tutti i file del gioco, versione e impronta. Uso: node tools/sw.js [cartella]
const fs=require('fs'),path=require('path'),crypto=require('crypto');process.chdir(process.argv[2]||path.join(__dirname,'..'));
const giu=d=>fs.readdirSync(d,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1).flatMap(f=>f.isDirectory()?giu(d+'/'+f.name):[d+'/'+f.name]);
const F=['index.html','fonts.css','manifest.webmanifest','privacy.html','note-legali.html',...['fonts','lib','icons','js','js-en'].flatMap(giu)].filter(f=>!/social\.jpg$|elenco\.json$/.test(f));
const h=crypto.createHash('sha1'),I={};for(const f of F){const d=fs.readFileSync(f);h.update(f).update(d);I[f]=crypto.createHash('sha1').update(d).digest('hex').slice(0,8)}I['./']=I['index.html'];
const N=fs.readFileSync('js/data.js','utf8').match(/const VER = '(\d+\.\d+\.\d+)'/)[1];
// l'elenco con le impronte cambia a ogni versione; sw.js invece resta uguale, così il browser non deve mai sostituirlo mentre si gioca
fs.writeFileSync('elenco.json',JSON.stringify({v:N,c:'bec-'+h.digest('hex').slice(0,10),f:I}));
fs.writeFileSync('sw.js',`// Generato da tools/sw.js: non modificare a mano
// Serve il gioco dalla copia sul dispositivo. Quale copia usare lo dice bec-stato: la scarica e la sceglie il gioco (js/aggiorna.js)
const ST='bec-stato',P='stato',dov=async()=>{const r=await(await caches.open(ST)).match(P);return r?r.json():null};let A=null;
self.addEventListener('install',e=>e.waitUntil((async()=>{if(!await dov()){const E=await(await fetch('elenco.json',{cache:'no-store'})).json(),c=await caches.open(E.c),L=Object.keys(E.f);
  await Promise.all(Array.from({length:8},async()=>{for(let f;(f=L.shift());)if(!await c.match(f)){const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw new Error(f);await c.put(f,r)}}));
  await c.put('impronte',new Response(JSON.stringify(E.f)));await(await caches.open(ST)).put(P,new Response(JSON.stringify({v:E.v,c:E.c})))}
 if(!self.registration.active)return self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const s=await dov();for(const k of await caches.keys())if(k.startsWith('bec-')&&k!==ST&&k!==s?.c)await caches.delete(k);return self.clients.claim()})()));
// servono solo alle versioni fino alla 0.58, che decidevano il passaggio da qui
self.addEventListener('message',e=>{if(e.data==='vai')self.skipWaiting();else if(e.data==='versione')e.waitUntil(dov().then(s=>e.ports[0]?.postMessage(s?.v||'')))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('n')||/\\/(versione\\.txt|elenco\\.json)$/.test(u.pathname))return;
 if(!A||e.request.mode==='navigate')A=dov();
 e.respondWith(A.then(async s=>s&&await(await caches.open(s.c)).match(e.request,{ignoreSearch:true})||fetch(e.request)))});
`);
console.log('sw.js',N,F.length+1,'file');
