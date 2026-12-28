// aggiorna elenco e versione dei file nella cache offline (sw.js)
const fs=require('fs'),path=require('path'),crypto=require('crypto');process.chdir(path.join(__dirname,'..'));
const js=['js','js-en'].flatMap(d=>fs.readdirSync(d).sort().map(f=>d+'/'+f));
const F=['./','index.html','manifest.webmanifest','lib/three.min.js','icons/192.png','icons/512.png',...js];
const h=crypto.createHash('sha1');for(const f of['index.html',...js])h.update(fs.readFileSync(f));
const s=fs.readFileSync('sw.js','utf8').replace(/const V='bec-[0-9a-f]{10}',F=\[.*?\];/s,()=>`const V='bec-${h.digest('hex').slice(0,10)}',F=${JSON.stringify(F)};`);
fs.writeFileSync('sw.js',s);
