'use strict';
// AGGIORNAMENTI: il gioco parte dalla copia salvata sul dispositivo, anche senza rete, e a ogni avvio chiede se c'è una versione nuova.
// Se c'è la scarica in sottofondo e la mette in uso da sola appena il giocatore è nel menu iniziale, mai a metà partita
const Agg={st:'fermo',sw:0,nuova:'',t:0,pc:0,dico:'',
 // la copia sul dispositivo esiste solo su HTTPS: altrove si controlla la versione, ma senza rete non si gioca
 puo:()=>'serviceWorker'in navigator&&isSecureContext,
 piu:(a,b)=>{const A=a.split('.').map(Number),C=b.split('.').map(Number);for(let i=0;i<3;i++)if(A[i]!==C[i])return A[i]>C[i];return false},
 mem(k,v){try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}return null},
 // quale copia usa il dispositivo: {v: versione, c: nome della copia}
 async stato(s){const c=await caches.open('bec-stato');if(s)return c.put('stato',new Response(JSON.stringify(s)));const r=await c.match('stato');return r?r.json():null},
 // si può ricaricare senza disturbare: menu iniziale aperto, nessuna finestra e nessuna scelta in corso
 libero:()=>!PLAY&&!$('title').classList.contains('hid')&&!$('tmain').classList.contains('hid')&&$('modal').classList.contains('hid')&&$('busy').hidden,
 async init(){if(window.APK||!App.own||!/^https?:$/.test(location.protocol))return;const b=document.createElement('button');b.id='agg';b.type='button';b.setAttribute('aria-live','polite');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="g" d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.500 3.500v4h-4"/><path class="v" d="M5 12.500l4.500 4.500L19 7.500"/></svg><span></span><i></i>';b.onclick=()=>this.tocca();$('ver').after(b);
  const ok=this.mem('agg_ok');if(ok===VER)this.dici('Aggiornato alla '+VER,6e3);this.mem('agg_ok',null);this.mostra();
  if(this.puo())try{const r=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});this.sw=1;
   // la versione vecchia non serve più quando la pagina gira già sulla nuova
   const s=await this.stato();if(s?.v===VER&&r.active)for(const k of await caches.keys())if(/^bec-/.test(k)&&k!=='bec-stato'&&k!==s.c)caches.delete(k)}catch(e){}
  this.cerca();addEventListener('online',()=>this.cerca());addEventListener('offline',()=>{if(this.st!=='pronta')this.metti('offline')});
  const se=m=>{if(!document.hidden&&Date.now()-this.t>m)this.cerca()};document.addEventListener('visibilitychange',()=>se(3e5));setInterval(()=>se(12e5),6e4);
  setInterval(()=>{if(this.st==='pronta')this.subentra()},1200)},
 // mentre i file arrivano sul server una copia può risultare incompleta: si ritenta poco dopo
 riprova(){this.metti('errore');clearTimeout(this.rt);this.rt=setTimeout(()=>{if(this.st==='errore')this.cerca()},2e4)},
 async cerca(mano){if(this.st==='cerca'||this.st==='scarica'||this.st==='pronta')return;this.metti('cerca');let v='';
  try{const r=await fetch('versione.txt?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout?.(12e3)});v=r.ok?(await r.text()).trim():''}catch(e){}
  this.t=Date.now();if(!/^\d+\.\d+\.\d+$/.test(v)){if(mano)this.dici(this.sw&&navigator.serviceWorker.controller?'Senza rete, puoi giocare lo stesso':'Senza rete');return this.metti('offline')}
  let s=null;if(this.sw)try{s=await this.stato()}catch(e){}
  const avanti=this.piu(v,VER);if(!avanti){if(mano)this.dici('Hai già l’ultima versione');this.metti('ultima');
   // dopo una ricarica forzata la pagina è nuova ma la copia è vecchia: la si aggiorna in silenzio
   if(s&&this.piu(v,s.v))this.copia(v).catch(()=>{});return}
  this.nuova=v;if(!s)return this.metti('pronta');
  this.pc=0;this.metti('scarica');try{await this.copia(v);this.metti('pronta')}catch(e){this.riprova()}},
 // prepara la copia nuova: i file identici si prendono da quella che c'è, dalla rete arrivano solo quelli cambiati
 async copia(v){const E=await(await fetch('elenco.json?t='+Date.now(),{cache:'no-store'})).json();if(E.v!==v)throw new Error('copia incompleta sul server');
  const s=await this.stato(),c=await caches.open(E.c),o=s&&s.c!==E.c?await caches.open(s.c):null,H=await(await o?.match('impronte'))?.json()||{},L=Object.keys(E.f),tot=L.filter(f=>H[f]!==E.f[f]).length;let n=0;
  await Promise.all(Array.from({length:8},async()=>{for(let f;(f=L.shift());){if(H[f]===E.f[f]){const r=await o.match(f);if(r){await c.put(f,r);continue}}
   if(!await c.match(f)){const r=await fetch(f+(f.includes('?')?'&':'?')+'n='+v,{cache:'reload'});if(!r.ok)throw new Error(f);await c.put(f,r)}n++;this.pc=Math.round(n/Math.max(1,tot)*100);if(n%3===0)this.mostra()}}));
  await c.put('impronte',new Response(JSON.stringify(E.f)));await this.stato({v:E.v,c:E.c})},
 // da sola fino a tre volte per versione: se non basta resta il pulsante, così la pagina non si ricarica all'infinito
 subentra(){if(this.va||!this.libero())return;const[v,n]=(this.mem('agg_p')||'').split('|'),k=v===this.nuova?+n||0:0;if(k>2)return;this.mem('agg_p',this.nuova+'|'+(k+1));this.passa()},
 async passa(){this.va=1;if(PLAY)saveGame(1);if(this.nuova)this.mem('agg_ok',this.nuova);$('busyt').textContent=this.nuova?'Aggiornamento alla '+this.nuova:'Aggiornamento del gioco';$('busys').textContent='Un momento e si riparte';$('busy').hidden=false;
  if(this.sw&&(await this.stato().catch(()=>0))?.v===this.nuova)return location.reload();
  // senza copia sul dispositivo si ricaricano i file uno a uno, così il browser non riusa quelli vecchi
  try{await Promise.all([location.href,'fonts.css',...[...document.scripts].map(s=>s.src).filter(Boolean)].map(u=>fetch(u,{cache:'reload'})))}catch(e){this.va=0;$('busy').hidden=true;return this.riprova()}location.reload()},
 tocca(){this.st==='pronta'?this.passa():this.cerca(1)},
 dici(t,ms=3500){this.dico=t;clearTimeout(this.dt);this.dt=setTimeout(()=>{this.dico='';this.mostra()},ms);this.mostra()},
 metti(s){const era=this.st;this.st=s;if(s==='pronta'&&era!==s&&PLAY&&!S?.demo)emit('È pronta una nuova versione del gioco: entrerà da sola quando torni al menu iniziale.','good');this.mostra();if(s==='pronta')this.subentra()},
 mostra(){const b=$('agg');if(!b)return;const s=this.st,v=this.nuova,t=s==='pronta'?(v?`Aggiorna alla ${v}`:'Aggiorna il gioco'):s==='scarica'?`Arriva la ${v}, ${this.pc}%`:this.dico||(s==='errore'?'Riprova ad aggiornare':'');
  b.querySelector('span').textContent=t;b.querySelector('i').style.width=s==='scarica'?this.pc+'%':'0';b.className=s+(t?' t':'');b.disabled=s==='cerca'||s==='scarica';
  b.title=b.ariaLabel=t||(s==='cerca'?'Controllo gli aggiornamenti':s==='offline'?'Senza rete':s==='ultima'?'Il gioco è aggiornato. Tocca per controllare di nuovo':'Cerca aggiornamenti')}};
Agg.init();
{const T0=showTitle;showTitle=function(){T0();if(Date.now()-Agg.t>6e4&&Agg.t)Agg.cerca()}}
