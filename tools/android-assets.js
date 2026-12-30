// prepara android/app/src/main/assets/www: il gioco com'è sul sito, ma con i font dentro e senza richieste di rete
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
const W='android/app/src/main/assets/www';fs.rmSync(W,{recursive:true,force:true});fs.mkdirSync(W+'/fonts',{recursive:true});
for(const d of['js','js-en','lib'])fs.cpSync(d,W+'/'+d,{recursive:true});
const N={'alegreya-sans':'Alegreya Sans',cinzel:'Cinzel','grenze-gotisch':'Grenze Gotisch'};let css='';
for(const f of fs.readdirSync('android/fonts')){fs.copyFileSync('android/fonts/'+f,W+'/fonts/'+f);const m=f.match(/^(.+)-latin-(\d+)-normal\.woff2$/);if(m)css+=`@font-face{font-family:'${N[m[1]]}';font-weight:${m[2]};font-display:block;src:url(fonts/${f}) format('woff2')}\n`}
fs.writeFileSync(W+'/fonts.css',css);
let h=fs.readFileSync('index.html','utf8');
h=h.replace(/<link[^>]*(?:fonts\.g|"fonts\.css")[^>]*>\s*/g,'').replace(/href="(privacy|note-legali)\.html"/g,'href="https://schengatto.github.io/virtu-e-fortuna/$1.html"').replace(/<link rel="(?:manifest|icon|apple-touch-icon)"[^>]*>/g,'').replace('<meta name="viewport"',()=>`<link rel="stylesheet" href="fonts.css"><script>window.APK=1;try{new Function('a','a??=1')}catch(e){document.write('<p style="font:18px/1.5 sans-serif;padding:40px 24px;color:#f3e4c0;background:#1d1209">Il motore web di questo dispositivo è troppo vecchio. Aggiorna <b>Android System WebView</b> e <b>Chrome</b> dal Play Store, poi riapri il gioco.<br><br>This device’s web engine is too old. Please update <b>Android System WebView</b> and <b>Chrome</b> from the Play Store, then reopen the game.</p>')}</script><meta name="viewport"`);
if(/fonts\.googleapis|cdn\./.test(h)||!h.includes('window.APK=1'))throw new Error('pagina non adatta alla versione senza rete');
fs.writeFileSync(W+'/index.html',h);
