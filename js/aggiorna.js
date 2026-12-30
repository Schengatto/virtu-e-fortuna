'use strict';
// AGGIORNAMENTI: il gioco parte sempre dalla copia salvata sul dispositivo, anche senza rete. Se c'è internet cerca una versione nuova,
// la scarica tutta in sottofondo e la mette in uso solo quando il giocatore lo decide, mai a metà partita
const Agg={st:'fermo',reg:null,nuova:'',t:0,ric:0,
 // la copia sul dispositivo esiste solo su HTTPS: altrove si controlla la versione, ma senza rete non si gioca
 puo:()=>'serviceWorker'in navigator&&isSecureContext,
 piu:(a,b)=>{const A=a.split('.').map(Number),C=b.split('.').map(Number);for(let i=0;i<3;i++)if(A[i]!==C[i])return A[i]>C[i];return false},
 chiedi:w=>new Promise(ok=>{const c=new MessageChannel(),t=setTimeout(()=>ok(''),3000);c.port1.onmessage=e=>{clearTimeout(t);ok(String(e.data||''))};w.postMessage('versione',[c.port2])}),
 async init(){if(window.APK||!App.own||!/^https?:$/.test(location.protocol))return;const b=document.createElement('button');b.id='agg';b.type='button';b.setAttribute('aria-live','polite');b.onclick=()=>this.tocca();$('ver').after(b);this.mostra();
  if(this.puo()){navigator.serviceWorker.addEventListener('controllerchange',()=>{if(this.ric){this.ric=0;location.reload()}else this.mostra()});
   try{this.reg=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'})}catch(e){}
   if(this.reg){this.reg.addEventListener('updatefound',()=>this.segui(this.reg.installing));if(this.reg.installing)this.segui(this.reg.installing);if(this.reg.waiting)await this.attesa()}}
  this.cerca();addEventListener('online',()=>this.cerca());addEventListener('offline',()=>{if(this.st!=='pronta')this.metti('offline')});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-this.t>18e5)this.cerca()});setInterval(()=>{if(!document.hidden)this.cerca()},36e5)},
 segui(w){if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed'&&this.reg.waiting)this.attesa();else if(w.state==='activated')this.mostra();else if(w.state==='redundant'&&this.st==='scarica')this.metti('errore')})},
 // la copia nuova è completa: se la pagina è già di quella versione subentra in silenzio
 async attesa(){const w=this.reg.waiting;if(!w)return;const v=await this.chiedi(w);if(v===VER)return w.postMessage('vai');if(v)this.nuova=v;this.metti('pronta')},
 async cerca(){if(this.st==='cerca'||this.st==='scarica'||this.st==='pronta')return;this.metti('cerca');let v='';
  try{const r=await fetch('versione.txt?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout?.(12e3)});v=r.ok?(await r.text()).trim():''}catch(e){}
  if(!/^\d+\.\d+\.\d+$/.test(v))return this.metti('offline');this.t=Date.now();
  if(!this.piu(v,VER))return this.metti('ultima');this.nuova=v;
  if(!this.reg)return this.metti('pronta');
  this.metti('scarica');try{await this.reg.update()}catch(e){return this.metti('errore')}
  if(this.reg.waiting)this.attesa();else if(!this.reg.installing&&this.st==='scarica')this.metti('errore')},
 async tocca(){if(this.st!=='pronta')return this.cerca();if(PLAY)saveGame(1);const w=this.reg?.waiting;
  if(w){this.ric=1;w.postMessage('vai');setTimeout(()=>{if(this.ric)location.reload()},6000);return}
  // senza copia sul dispositivo si ricaricano i file uno a uno, così il browser non riusa quelli vecchi
  this.metti('scarica');try{await Promise.all([location.href,...[...document.scripts].map(s=>s.src).filter(Boolean)].map(u=>fetch(u,{cache:'reload'})))}catch(e){return this.metti('errore')}location.reload()},
 metti(s){const era=this.st;this.st=s;if(s==='pronta'&&era!==s&&PLAY&&!S?.demo)emit('È pronta una nuova versione del gioco. La trovi nel menu iniziale','good');this.mostra()},
 mostra(){const b=$('agg');if(!b)return;const sw=this.puo()&&!!navigator.serviceWorker.controller,s=this.st;
  b.textContent=s==='pronta'?(this.nuova?`Aggiorna alla ${this.nuova}`:'Aggiorna il gioco'):s==='cerca'?'Controllo gli aggiornamenti…':s==='scarica'?'Scarico la nuova versione…':s==='offline'?(sw?'Senza rete, puoi giocare lo stesso':'Senza rete'):s==='errore'?'Aggiornamento non riuscito, riprova':s==='ultima'?(sw?'Aggiornato e pronto anche senza rete':'Aggiornato'):'Cerca aggiornamenti';
  b.className=s;b.disabled=s==='cerca'||s==='scarica'}};
Agg.init();
