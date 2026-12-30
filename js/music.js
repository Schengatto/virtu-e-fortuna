// Musica di sottofondo: brani originali in modi medievali, suonati dal vivo da liuto, flauto dolce, viella e tamburi sintetizzati.
// Melodie come [grado della scala, durata in crome]; null = pausa. Grado 0 = tonica, 7 = ottava sopra.
const MODES={dor:[0,2,3,5,7,9,10],mix:[0,2,4,5,7,9,10],eol:[0,2,3,5,7,8,10],ion:[0,2,4,5,7,9,11]};
const TUNES={
 approdo:{n:'L’approdo',mode:'dor',t:62,bpm:92,m:6,dr:'soft',ch:[0,0,-1,0, 2,-1,-3,0],
  A:[[0,3],[4,2],[3,1],[4,3],[6,2],[4,1],[5,2],[4,1],[3,2],[1,1],[2,3],[0,3],[0,3],[4,2],[3,1],[4,3],[7,2],[6,1],[5,2],[3,1],[4,2],[1,1],[0,6]],
  B:[[7,3],[6,2],[5,1],[6,2],[4,1],[4,3],[5,2],[6,1],[7,2],[8,1],[7,6],[7,3],[6,2],[5,1],[4,2],[3,1],[2,3],[3,2],[1,1],[2,2],[-1,1],[0,6]]},
 piazza:{n:'Saltarello della piazza',mode:'mix',t:67,bpm:116,m:6,dr:'dance',ch:[0,0,-1,-3, 0,3,-1,0],
  A:[[4,1],[3,1],[2,1],[2,2],[0,1],[2,1],[3,1],[4,1],[4,3],[5,1],[4,1],[3,1],[3,2],[1,1],[1,1],[2,1],[3,1],[1,3],[4,1],[3,1],[2,1],[2,2],[4,1],[7,2],[6,1],[5,3],[4,1],[3,1],[2,1],[1,2],[-1,1],[0,6]],
  B:[[7,2],[7,1],[6,1],[5,1],[4,1],[5,2],[6,1],[4,3],[5,2],[5,1],[4,1],[3,1],[2,1],[3,2],[4,1],[1,3],[7,2],[7,1],[8,1],[7,1],[6,1],[7,2],[5,1],[4,3],[4,1],[3,1],[2,1],[1,1],[2,1],[-1,1],[0,6]]},
 bottega:{n:'Le botteghe',mode:'dor',t:64,bpm:100,m:8,dr:'walk',ch:[0,-1,0,-3, 2,-1,0,0],
  A:[[0,2],[2,1],[3,1],[4,2],[4,2],[3,1],[2,1],[1,2],[2,4],[0,2],[2,1],[3,1],[4,2],[6,2],[5,1],[4,1],[3,2],[4,4],[4,2],[5,1],[4,1],[3,2],[2,2],[1,1],[2,1],[3,1],[1,1],[2,4],[0,1],[1,1],[2,1],[3,1],[1,2],[-1,2],[0,8]],
  B:[[7,2],[6,1],[7,1],[5,2],[4,2],[5,1],[6,1],[5,1],[4,1],[3,4],[4,2],[3,1],[4,1],[2,2],[1,2],[2,1],[3,1],[4,1],[2,1],[1,4],[7,2],[6,1],[7,1],[8,2],[7,2],[6,1],[5,1],[4,2],[4,4],[4,1],[3,1],[2,1],[1,1],[2,2],[-1,2],[0,8]]},
 raccolto:{n:'Gagliarda del raccolto',mode:'ion',t:65,bpm:128,m:6,dr:'dance',ch:[0,-3,0,-1, 3,0,-1,0],
  A:[[0,1],[1,1],[2,1],[4,2],[2,1],[5,1],[4,1],[2,1],[1,3],[0,1],[1,1],[2,1],[4,2],[5,1],[4,1],[2,1],[1,1],[2,3],[5,2],[7,1],[5,1],[4,1],[2,1],[4,2],[2,1],[1,3],[2,1],[4,1],[2,1],[1,1],[2,1],[-2,1],[0,6]],
  B:[[4,2],[5,1],[7,2],[5,1],[8,1],[7,1],[5,1],[4,3],[4,2],[5,1],[7,1],[5,1],[4,1],[2,1],[4,1],[2,1],[1,3],[5,1],[4,1],[5,1],[7,2],[5,1],[4,1],[2,1],[1,1],[2,3],[2,1],[1,1],[2,1],[4,1],[1,2],[0,6]]},
 neve:{n:'Pavana della neve',mode:'eol',t:60,bpm:72,m:6,dr:'none',ch:[0,0,-2,-1, 3,2,-1,0],
  A:[[4,4],[3,1],[2,1],[3,4],[1,2],[2,4],[0,2],[-1,6],[0,4],[1,1],[2,1],[4,4],[5,2],[4,3],[2,2],[1,1],[0,6]],
  B:[[7,4],[6,1],[5,1],[4,6],[5,4],[4,1],[3,1],[2,6],[3,3],[4,2],[5,1],[4,3],[2,3],[1,4],[-1,2],[0,6]]},
 villanella:{n:'Villanella del porto',mode:'ion',t:62,bpm:104,m:8,dr:'walk',ch:[0,3,0,-3, 0,3,-3,0],
  A:[[4,2],[4,1],[5,1],[4,2],[2,2],[3,2],[5,2],[7,3],[5,1],[4,2],[2,1],[3,1],[4,2],[0,2],[1,3],[2,1],[1,4],[4,2],[4,1],[5,1],[4,2],[7,2],[5,2],[3,1],[4,1],[5,2],[3,2],[4,1],[3,1],[2,1],[1,1],[-1,2],[1,2],[0,8]],
  B:[[7,3],[6,1],[7,2],[4,2],[5,2],[7,1],[5,1],[3,4],[4,1],[5,1],[4,1],[2,1],[0,2],[4,2],[6,2],[4,2],[1,4],[7,2],[8,1],[9,1],[7,2],[4,2],[5,2],[7,2],[5,1],[4,1],[3,2],[4,2],[1,1],[2,1],[-1,2],[1,2],[0,8]]},
 ricercare:{n:'Ricercare della sera',mode:'dor',t:60,bpm:66,m:8,dr:'none',ch:[0,-2,-1,0, 2,-1,-3,0],
  A:[[4,4],[3,2],[2,2],[2,3],[3,1],[5,4],[3,2],[1,2],[3,3],[4,1],[2,6],[null,2],[4,3],[6,1],[6,4],[6,2],[5,1],[4,1],[3,4],[4,2],[1,2],[-1,4],[0,8]],
  B:[[7,4],[6,2],[4,2],[5,4],[7,2],[5,2],[6,3],[5,1],[3,4],[4,6],[null,2],[6,2],[8,2],[6,4],[8,1],[6,1],[5,2],[3,4],[4,1],[3,1],[1,2],[1,3],[-1,1],[0,8]]},
 tarantella:{n:'Tarantella dei vicoli',mode:'eol',t:64,bpm:148,m:6,dr:'dance',ch:[0,0,3,0, 0,-1,-3,0],
  A:[[4,1],[3,1],[4,1],[2,1],[3,1],[4,1],[7,2],[4,1],[4,3],[5,1],[4,1],[5,1],[3,1],[4,1],[5,1],[4,2],[2,1],[2,3],[4,1],[3,1],[4,1],[2,1],[1,1],[2,1],[3,1],[2,1],[3,1],[1,2],[-1,1],[1,1],[2,1],[1,1],[-1,1],[-3,1],[-1,1],[0,6]],
  B:[[7,2],[7,1],[9,2],[7,1],[7,1],[6,1],[7,1],[4,3],[5,2],[5,1],[7,2],[5,1],[4,1],[5,1],[4,1],[2,3],[7,1],[6,1],[7,1],[9,1],[8,1],[7,1],[6,1],[5,1],[6,1],[3,3],[4,1],[3,1],[1,1],[2,1],[1,1],[-1,1],[0,6]]},
 assalto:{n:'Il corno suona',mode:'dor',t:57,bpm:138,m:8,dr:'war',ch:[0,0,-1,0, 2,-1,-3,0],
  A:[[0,2],[0,1],[1,1],[2,2],[0,2],[3,2],[2,1],[1,1],[0,4],[0,2],[0,1],[1,1],[2,2],[4,2],[3,1],[2,1],[1,2],[2,4],[4,2],[4,1],[5,1],[4,2],[2,2],[3,1],[2,1],[1,1],[2,1],[0,4],[4,1],[3,1],[2,1],[1,1],[-1,2],[1,2],[0,8]],
  B:[[7,2],[7,1],[6,1],[7,2],[4,2],[6,2],[5,1],[4,1],[5,4],[4,2],[4,1],[3,1],[4,2],[2,2],[3,1],[2,1],[1,2],[2,4],[7,2],[7,1],[8,1],[7,2],[6,2],[5,1],[4,1],[3,1],[4,1],[2,4],[3,2],[2,1],[1,1],[-1,2],[1,2],[0,8]]}
};
const Music={on:1,vol:.5,cur:null,next:0,evs:[],timer:0,
 cfg(){try{const c=JSON.parse(localStorage.getItem('bc_mus'));if(c){this.on=c.on?1:0;this.vol=clamp(+c.vol||0,0,1)}}catch(e){}},
 save(){try{localStorage.setItem('bc_mus',JSON.stringify({on:this.on,vol:this.vol}))}catch(e){}},
 // catena dal vivo: solo volume e compressore. Riverbero e strumenti stanno già dentro le frasi preparate da frase()
 bus(c){const inp=c.createGain(),g=c.createGain(),cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=3;inp.connect(cp).connect(g).connect(c.destination);return{inp,g}},
 sala(c){let b=this.ir;if(!b||b.sampleRate!==c.sampleRate){const n=Math.floor(c.sampleRate*1.7);b=this.ir=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const a=b.getChannelData(k);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}}const inp=c.createGain(),dry=c.createGain(),wet=c.createGain(),cv=c.createConvolver();cv.buffer=b;dry.gain.value=.85;wet.gain.value=.3;inp.connect(dry).connect(c.destination);inp.connect(cv).connect(wet).connect(c.destination);return inp},
 // corda pizzicata (Karplus-Strong), calcolata una volta per nota
 pluck(c,m){const K=this.kb||(this.kb={}),k=m+'_'+c.sampleRate;if(K[k])return K[k];const f=440*Math.pow(2,(m-69)/12),sr=c.sampleRate,n=Math.floor(sr*1.9),P=sr/f,L=Math.floor(P),b=c.createBuffer(1,n,sr),a=b.getChannelData(0),q=new Float32Array(L+1);let lp=0;for(let i=0;i<=L;i++){lp+=((Math.random()*2-1)-lp)*.55;q[i]=lp}const fr=P-L,dc=Math.pow(.001,1/(f*(m<55?2.4:1.7)));let j=0;for(let i=0;i<n;i++){const j1=(j+1)%(L+1),y=q[j]*(1-fr)+q[j1]*fr;a[i]=y;q[j]=(q[j]*.5+q[j1]*.5)*dc;j=j1}let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(a[i]));for(let i=0;i<n;i++)a[i]=a[i]/pk*Math.min(1,(n-i)/(sr*.2));return K[k]=b},
 lute(c,o,m,t,v){const s=c.createBufferSource(),g=c.createGain();s.buffer=this.pluck(c,m);g.gain.value=v;s.connect(g).connect(o);s.start(t)},
 flute(c,o,m,t,d,v){const f=440*Math.pow(2,(m-69)/12),g=c.createGain(),lf=c.createOscillator(),lg=c.createGain();lf.frequency.value=5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+Math.min(.35,d));lf.connect(lg);const e=Math.max(.08,d*.94);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.045);g.gain.setValueAtTime(v*.86,t+Math.max(.05,e-.07));g.gain.linearRampToValueAtTime(.0001,t+e);for(const[ty,k,a]of[['sine',1,1],['triangle',2,.16],['sine',3,.07]]){const w=c.createOscillator(),q=c.createGain();w.type=ty;w.frequency.value=f*k;lg.connect(w.frequency);q.gain.value=a;w.connect(q).connect(g);w.start(t);w.stop(t+e+.05)}lf.start(t);lf.stop(t+e+.05);g.connect(o)},
 viella(c,o,m,t,d,v){const f=440*Math.pow(2,(m-69)/12),g=c.createGain(),l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=f*4.2;l.Q.value=.6;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.18,d*.4));g.gain.setValueAtTime(v,t+d*.8);g.gain.linearRampToValueAtTime(.0001,t+d+.12);for(const dt of[-4,3]){const w=c.createOscillator();w.type='sawtooth';w.frequency.value=f;w.detune.value=dt;w.connect(l);w.start(t);w.stop(t+d+.2)}l.connect(g).connect(o)},
 drum(c,o,t,k,v){const g=c.createGain();g.connect(o);if(k==='b'){const w=c.createOscillator();w.frequency.setValueAtTime(120,t);w.frequency.exponentialRampToValueAtTime(58,t+.13);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.32);w.connect(g);w.start(t);w.stop(t+.35)}else{const n=this.nz&&this.nz.sampleRate===c.sampleRate?this.nz:(this.nz=(()=>{const b=c.createBuffer(1,c.sampleRate*.3,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;return b})()),s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=n;f.type=k==='j'?'highpass':'bandpass';f.frequency.value=k==='j'?6500:900;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+(k==='j'?.09:.07));s.connect(f).connect(g);s.start(t);s.stop(t+.2)}},
 // stende un brano intero come lista di eventi [tempo, funzione]
 score(id,seed){const T=TUNES[id],R=rng(seed||1),e=60/T.bpm/(T.m===6?3:2),sc=MODES[T.mode],nt=(d,o=0)=>{const i=((d%7)+7)%7;return T.t+sc[i]+12*Math.floor(d/7)+o},ev=[];let t=0;const bar=T.m*e,war=T.dr==='war';
  const parts=[['A',0],['A',1],['B',1],['B',2],['A',2],['A',3]];parts.forEach(([p,lay],pi)=>{const L=T[p],len=L.reduce((a,x)=>a+x[1],0),bars=len/T.m;let q=0;
    L.forEach(([d,n],i)=>{const at=t+q*e,dur=n*e;q+=n;if(d===null)return;const hu=(R()-.5)*.012;
      const fl=lay>=1&&!(war&&lay<2);if(war)ev.push([at,(c,o)=>this.viella(c,o,nt(d),at,dur*.9,.075)]);if(fl)ev.push([at,(c,o)=>this.flute(c,o,nt(d,12),at+hu,dur,war?.1:.15)]);if(!fl||lay===3||T.dr!=='none')ev.push([at,(c,o)=>this.lute(c,o,nt(d,war?0:0),at+hu,fl?.2:.34)]);
      if(fl&&n>=2&&R()<.22&&!war)ev.push([at,(c,o)=>this.flute(c,o,nt(d+1,12),at,.07,.09)]); // acciaccatura
      if(lay>=2&&n>=2)ev.push([at,(c,o)=>this.lute(c,o,nt(d-2),at+.012,.15)])});
    for(let b=0;b<bars;b++){const at=t+b*bar,rt=T.ch[b%T.ch.length],lo=nt(rt,-12),ff=nt(rt+4,-12);
      ev.push([at,(c,o)=>this.viella(c,o,nt(0,-12),at,bar,war?.06:.038)],[at,(c,o)=>this.viella(c,o,nt(4,-12),at,bar,war?.04:.024)]);
      const beats=T.m===6?[0,3]:[0,2,4,6];beats.forEach((x,i)=>{const a=at+x*e;ev.push([a,(c,o)=>this.lute(c,o,i%2?ff:lo,a,.24)]);if(T.dr!=='none'&&lay>0){const a2=a+(T.m===6?2:1)*e;ev.push([a2,(c,o)=>this.lute(c,o,nt(rt+(i%2?2:4)),a2,.11)])}});
      const dr=(x,k,v)=>{const a=at+x*e;ev.push([a,(c,o)=>this.drum(c,o,a,k,v)])};
      if(T.dr==='dance'&&pi>0){dr(0,'b',.42);dr(3,'b',.26);dr(2,'s',.1);dr(5,'s',.12);if(lay>1)for(const x of[0,2,3,5])dr(x,'j',.05)}
      if(T.dr==='walk'&&pi>0){dr(0,'b',.3);dr(4,'s',.12);if(lay>1){dr(2,'j',.04);dr(6,'j',.05)}}
      if(T.dr==='soft'&&lay>1)dr(0,'b',.2);
      if(war){for(const x of[0,3,4,6])dr(x,'b',x?.38:.6);for(const x of[2,5,7])dr(x,'s',.16)}}
    t+=len*e});
  ev.sort((a,b)=>a[0]-b[0]);return{ev,len:t}},
 pick(){if(!S||S.demo||!S.founded)return'approdo';if(S.wv)return'assalto';const L=season()===3?['neve','ricercare','neve','ricercare','bottega']:season()===2?['raccolto','tarantella','piazza','bottega','ricercare']:season()===1?['tarantella','villanella','piazza','approdo','raccolto']:['villanella','piazza','bottega','approdo','ricercare'];const o=L.filter(x=>x!==this.last);return o[Math.floor(Math.random()*o.length)]},
 play(id,at){this.last=this.cur=id;const s=this.score(id,Math.floor(Math.random()*1e6));this.base=at;this.evs=s.ev;this.end=at+s.len;this.i=0;this.giro=(this.giro||0)+1},
 // Il brano si prepara a frasi di FR secondi, con un contesto audio non in tempo reale, molto prima che servano.
 // Durante l'ascolto si riproduce un solo campione già pronto: niente scatti anche se il gioco è impegnato o suonano altri effetti.
 async frase(){if(this.occ||!this.b||this.i>=this.evs.length)return;const FR=5,CODA=5.6,t0=this.evs[this.i][0];if(this.base+t0>AC.currentTime+13)return;this.occ=1;
  const giro=this.giro,b=this.b,sr=UI.mob?24000:32000,c=new OfflineAudioContext(2,Math.ceil((FR+CODA)*sr),sr),inp=this.sala(c),L=[];while(this.i<this.evs.length&&this.evs[this.i][0]<t0+FR)L.push(this.evs[this.i++][1]);
  try{let T=performance.now();for(const f of L){this.off=.02-t0;f(c,inp);this.off=0;if(performance.now()-T>5){await new Promise(r=>setTimeout(r,0));T=performance.now()}}
   const buf=await c.startRendering();if(giro!==this.giro||b!==this.b)return;
   const rit=AC.currentTime+.06-(this.base+t0-.02);if(rit>0){this.base+=rit;this.end+=rit}
   const s=AC.createBufferSource();s.buffer=buf;s.connect(b.inp);s.start(this.base+t0-.02);s.onended=()=>s.disconnect()}
  finally{this.off=0;this.occ=0;if(this.i>=this.evs.length)this.kb=null}},
 stop(f=.6){if(!this.b)return;const g=this.b.g.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(.0001,t+f);const old=this.b;this.b=null;this.cur=null;this.evs=[];setTimeout(()=>{try{old.g.disconnect()}catch(e){}},f*1000+2500)},
 tick(){if(!AC||AC.state!=='running'||!this.on||document.hidden){if(this.b&&(!this.on||document.hidden))this.stop(.4);return}
  const t=AC.currentTime;const war=!!(S&&S.wv&&!S.demo);if(this.cur&&war!==(this.cur==='assalto'))this.stop(.8);
  if(!this.b){this.b=this.bus(AC);this.b.g.gain.value=this.vol*.8;this.play(this.pick(),t+.25)}
  else if(this.i>=this.evs.length&&t>this.end+(this.cur==='assalto'?0:5+Math.random()*3)-.5)this.play(this.pick(),t+.3);
  this.frase().catch(e=>console.error(e))},
 setVol(v){this.vol=v;if(this.b)this.b.g.gain.setTargetAtTime(v*.8,AC.currentTime,.05);this.save()},
 toggle(){this.on=this.on?0:1;if(!this.on)this.stop(.4);this.save();this.tick()}
};
// gli strumenti chiamati dagli eventi passano dallo spostamento temporale quando il brano è dal vivo
{const raw={lute:Music.lute,flute:Music.flute,viella:Music.viella,drum:Music.drum};const live={score:Music.score};
 Music.score=function(id,seed){const p={...raw,b:0};const self=this;const S2=Object.create(this);for(const k in raw)S2[k]=function(c,o,...a){const off=self.off||0;const i=k==='drum'?0:1;a[i]=Math.max(c.currentTime,a[i]+off);return raw[k].call(self,c,o,...a)};return live.score.call(S2,id,seed)};}
Music.cfg();setInterval(()=>{try{Music.tick()}catch(e){console.error(e)}},120);

// ---- installazione come app
const App={ev:null,desk:null,state:'none',
 standalone:()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: window-controls-overlay)').matches,
 async init(){addEventListener('beforeinstallprompt',e=>{e.preventDefault();this.ev=e;this.state='chrome';this.show()});addEventListener('appinstalled',()=>{this.state='installed';this.ev=null;this.show()});
  if(window.APK){this.state='installed';return this.show()}
  let own=false;try{own=window.top===window}catch(e){}
  this.own=own;if(own&&/^https?:$/.test(location.protocol)){}
  if(this.standalone())this.state='installed';
  try{const d=await window.claude?.use?.('desktop');if(d){this.desk=d;if(d.window){this.state='installed';d.app?.dock.setIcon(appIcon(256)).catch(()=>{})}else{const s=await d.install?.state();if(s==='available')this.state='claude';else if(s==='installed')this.state='installed'}}}catch(e){}this.show()},
 show(){if(this.state==='none')this.state='manual';const b=$('tinst');if(b)b.classList.toggle('hid',this.state==='installed');if(!$('modal').classList.contains('hid')&&UI.menuOpen)UI.menu()},
 async go(){if(this.state==='chrome'&&this.ev){this.ev.prompt();const r=await this.ev.userChoice.catch(()=>null);if(r?.outcome==='accepted'){this.state='installed'}this.ev=null;if(this.state!=='installed')this.state='manual';return this.show()}
  if(this.state==='claude'){const r=await this.desk.install.request().catch(()=>'failed');if(r==='installed'){this.state='installed';return this.show()}if(r==='cancelled')return}
  UI.modal(`<h2>Installa il gioco</h2>${this.own&&!isSecureContext?`<p>Da questo indirizzo il browser non permette di installare il gioco né di usarlo senza rete. Serve un indirizzo che inizia con <b>https</b>.</p>`:this.own?`<p>In Chrome o Edge su computer premi l’icona di installazione nella barra degli indirizzi. Su Android apri il menu <b>⋮</b> e scegli <b>Aggiungi a schermata Home</b>.</p><p>Se la voce non compare, il gioco potrebbe essere già installato.</p>`:`<p>Da questa pagina il browser non può installare il gioco: è ospitato dentro Claude, e Chrome installerebbe Claude.</p><p>Aprilo nell’<b>app desktop di Claude</b> e premi di nuovo questo pulsante: avrà una finestra e un’icona sue. Per installarlo da Chrome serve la versione messa su un sito tuo.</p>`}<div class="act"><button data-a="mclose" class="pri">Ho capito</button></div>`)}};
function appIcon(n){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,n);g.addColorStop(0,'#a9cfe4');g.addColorStop(.62,'#e6efdf');g.addColorStop(.63,'#7da24a');g.addColorStop(1,'#4f7a2b');x.fillStyle=g;x.fillRect(0,0,n,n);const im=Thumb('icona',()=>{const q=new Geo();MODEL.castle(q,2);return q},1.12,512).c;x.drawImage(im,n*.03,n*.0,n*.94,n*.94);return c.toDataURL('image/png')}
Object.assign(UI.acts,{inst(){App.go()},musT(){Music.toggle();UI.menu()}});
document.addEventListener('input',e=>{if(e.target.id==='mvol')Music.setVol(+e.target.value/100)});
$('tinst').onclick=()=>App.go();App.init();

// ---- schermo intero
const Full={el:()=>document.fullscreenElement||document.webkitFullscreenElement,on(){return!!this.el()},can:()=>!window.APK&&!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),
 ico(){const d=this.on()?'M6 1v5H1M10 1v5h5M6 15v-5H1M10 15v-5h5':'M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5';return`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true" style="vertical-align:-2px"><path d="${d}"/></svg>`},
 async go(){try{if(this.on())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{const e=document.documentElement;await(e.requestFullscreen||e.webkitRequestFullscreen).call(e,{navigationUI:'hide'})}}catch(e){const t='Questa finestra blocca lo schermo intero. Apri il gioco in una scheda sua, oppure premi F11 (su Mac Ctrl + Cmd + F).';if(PLAY)emit(t,'bad');else UI.modal(`<h2>Schermo intero</h2><p>${t}</p><div class="act"><button class="pri" data-a="mclose">Chiudi</button></div>`)}},
 upd(){const b=$('tfs');b.classList.toggle('hid',!this.can());b.lastElementChild.textContent=this.on()?'Esci da schermo intero':'Schermo intero';if(PLAY)UI.top();if(UI.menuOpen&&!$('modal').classList.contains('hid'))UI.menu()}};
UI.acts.full=()=>Full.go();$('tfs').onclick=()=>Full.go();for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>Full.upd());addEventListener('load',()=>Full.upd());

// ---- app Android: tasto Indietro (1 = gestito dal gioco, 0 = si può uscire) e musica ferma in sottofondo
window.appBack=()=>{const v=id=>{const e=$(id);return e&&!e.classList.contains('hid')};
 if(v('modal')){const m=$('modal'),b=m.querySelector('[data-v="close"],[data-a="mclose"],[data-v="albero"]');if(b)b.click();else if(UI.menuOpen||UI.techOpen||UI.saveOpen)UI.closeM();return 1}
 if(UI.treeOpen){UI.treeClose();return 1}
 if(!PLAY){if(v('tform')){const b=$('tback')||[...$('tform').querySelectorAll('button')].pop();b?.click();return 1}return 0}
 if(UI.gp>=0){UI.gclose();return 1}if(UI.mode){UI.setMode(null);return 1}if(UI.fltOn){UI.flt();return 1}
 if(UI.panel||UI.sel||UI.ship){UI.panel=null;UI.sel=null;UI.ship=null;UI.side(1);UI.rail();return 1}
 if(document.body.classList.contains('bld')){UI.drawer(0);return 1}UI.menu();return 1};
window.appPausa=p=>{try{if(p)saveGame();if(typeof AC!=='undefined'&&AC)p?AC.suspend():AC.resume()}catch(e){}};
