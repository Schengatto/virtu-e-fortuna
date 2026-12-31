// MUSICHE LUNGHE: quattro brani originali sui bassi più suonati del Rinascimento (passamezzo antico, romanesca, follia, bergamasca).
// Ogni sezione ha melodia [grado, crome] e accordi [semitoni dalla tonica, M o m, crome]. Il mezzo grado alza la nota: 6.5 è la sensibile.
{const i=n=>[0,'m',n],I=n=>[0,'M',n],III=n=>[3,'M',n],IV=n=>[5,'M',n],V=n=>[7,'M',n],VII=n=>[10,'M',n];
 const PA=n=>[i(n),VII(n),i(n),V(n),III(n),VII(n),i(n/2),V(n/2),i(n)], RO=[III(12),VII(12),i(12),V(12),III(12),VII(12),i(6),V(6),i(12)],
  FO=[i(6),V(6),i(6),VII(6),III(6),VII(6),i(6),V(6),i(6),V(6),i(6),VII(6),III(6),VII(6),i(3),V(3),i(6)], BE=[0,1,2,3].flatMap(()=>[I(4),IV(4),V(4),I(4)]);
 Object.assign(TUNES,{
 // danza di corte lenta, poi lo stesso giro in tempo svelto, e di nuovo la danza
 passamezzo:{n:"Passamezzo of the palace",mode:'dor',t:62,S:{
  A:{m:8,e:.35,ch:PA(8),v:[[4,3],[3,1],[2,2],[4,2],[3,3],[4,1],[6,2],[3,2],[4,2],[2,2],[0,2],[2,2],[1,3],[0,1],[-.5,4],[2,2],[4,2],[6,3],[5,1],[6,2],[4,2],[3,1],[2,1],[1,2],[2,2],[0,2],[1,3],[-.5,1],[0,8]]},
  B:{m:8,e:.35,ch:PA(8),v:[[7,4],[6,2],[4,2],[6,3],[5,1],[3,4],[4,2],[7,2],[7,1],[8,1],[9,2],[8,6],[6.5,2],[9,3],[8,1],[6,4],[8,2],[6,2],[3,2],[6,2],[7,2],[4,2],[8,2],[6.5,2],[7,8]]},
  C:{m:6,e:.19,ch:PA(6),v:[[4,2],[4,1],[2,2],[0,1],[1,2],[3,1],[6,3],[4,1],[3,1],[2,1],[0,3],[1,2],[1,1],[-.5,3],[2,2],[3,1],[4,2],[6,1],[6,1],[5,1],[4,1],[3,3],[2,2],[0,1],[1,2],[-.5,1],[0,6]]},
  D:{m:6,e:.19,ch:PA(6),v:[[7,2],[7,1],[9,2],[7,1],[8,2],[6,1],[6,1],[5,1],[3,1],[4,2],[7,1],[7,2],[9,1],[8,2],[8,1],[6.5,3],[9,1],[8,1],[9,1],[6,2],[4,1],[6,2],[8,1],[6,3],[7,2],[9,1],[8,2],[6.5,1],[7,6]]}},
  f:[['A','lute',0,0,''],['B','fl',0,0,'w'],['A','cor',1,1,'w'],['C','lute',0,0,'d'],['D','fl',0,1,'d'],['C','cor',1,0,'d'],['D','fl',1,1,'dj'],['C','spin',1,0,'d'],['D','fl',0,1,'dj'],['A','lute',1,1,'',1]]},
 // aria lenta da ballata, con l'organo che tiene gli accordi
 romanesca:{n:"Romanesca of the villa",mode:'eol',t:57,S:{
  A:{m:6,e:.33,ch:RO,v:[[6,4],[5,2],[4,4],[2,2],[3,3],[4,1],[5,2],[6,4],[3,2],[4,4],[3,2],[2,4],[0,2],[1,6],[-.5,6],[2,3],[3,1],[4,2],[6,4],[4,2],[3,2],[4,2],[5,2],[6,3],[5,1],[3,2],[4,2],[2,2],[0,2],[1,4],[-.5,2],[0,12]]},
  B:{m:6,e:.33,ch:RO,v:[[9,6],[9,2],[8,2],[6,2],[8,6],[6,4],[3,2],[7,4],[8,2],[9,4],[7,2],[8,8],[6.5,4],[9,2],[10,2],[11,2],[9,4],[6,2],[8,4],[10,2],[8,4],[6,2],[7,2],[8,2],[9,2],[8,4],[6.5,2],[7,12]]}},
  f:[['A','lute',0,0,'o'],['B','fl',0,0,'o'],['A','spin',1,1,''],['B','fl',1,1,'o',1]]},
 // follia antica: il giro torna sempre uguale e a ogni ritorno le voci si accendono
 follia:{n:"La Folia",mode:'dor',t:60,S:{
  A:{m:6,e:.24,ch:FO,v:[[0,3],[0,1],[1,2],[-.5,4],[1,2],[0,3],[2,1],[4,2],[3,4],[1,2],[2,3],[3,1],[4,2],[3,4],[1,2],[2,3],[1,1],[0,2],[1,2],[-.5,4],[0,3],[2,1],[4,2],[4,2],[6.5,2],[4,2],[7,3],[6,1],[4,2],[6,4],[3,2],[4,3],[3,1],[2,2],[1,3],[2,1],[3,2],[2,2],[0,1],[1,2],[-.5,1],[0,6]]},
  B:{m:6,e:.24,ch:FO,v:[[7,3],[8,1],[9,2],[8,4],[6.5,2],[7,2],[9,2],[11,2],[10,4],[8,2],[9,3],[8,1],[6,2],[8,4],[6,2],[7,2],[6,2],[4,2],[4,2],[6.5,4],[7,1],[8,1],[9,2],[7,2],[8,2],[6.5,2],[4,2],[4,2],[7,2],[9,2],[8,3],[7,1],[6,2],[6,2],[4,2],[6,2],[6,2],[8,2],[6,2],[7,2],[9,1],[8,2],[6.5,1],[7,6]]}},
  f:[['A','lute',0,0,''],['A','cor',0,1,'w'],['B','fl',0,0,'d'],['A','spin',1,0,'w'],['B','fl',1,1,'dj'],['A','cor',1,1,'dj',1]]},
 // danza da piazza dei facchini bergamaschi: quattro accordi e tanta allegria
 bergamasca:{n:"Bergamasca of the fair",mode:'ion',t:60,S:{
  A:{m:8,e:.2,ch:BE,v:[[4,2],[2,1],[4,1],[5,2],[3,2],[4,2],[1,1],[3,1],[2,4],[4,1],[5,1],[4,1],[2,1],[3,2],[5,2],[4,1],[3,1],[1,2],[0,4],[7,2],[4,1],[7,1],[7,1],[6,1],[5,2],[6,1],[5,1],[4,2],[4,2],[2,2],[2,1],[3,1],[4,2],[5,1],[4,1],[3,2],[1,2],[-1,2],[0,4]]},
  B:{m:8,e:.2,ch:BE,v:[[7,1],[7,1],[9,2],[10,1],[9,1],[7,2],[8,2],[6,2],[7,4],[9,1],[8,1],[7,1],[4,1],[5,1],[7,1],[10,2],[8,1],[7,1],[6,1],[8,1],[7,4],[11,2],[9,2],[10,2],[7,2],[8,1],[9,1],[8,1],[6,1],[7,2],[4,2],[4,1],[5,1],[7,2],[5,1],[7,1],[5,2],[4,1],[6,1],[8,2],[7,4]]},
  C:{m:8,e:.23,ch:BE,v:[[2,4],[3,3],[5,1],[4,4],[4,3],[2,1],[0,4],[0,2],[3,2],[1,2],[-1,2],[0,4],[4,4],[5,2],[7,2],[6,4],[7,3],[4,1],[2,2],[4,2],[3,2],[5,1],[3,1],[1,3],[-1,1],[0,4]]}},
  f:[['A','lute',0,0,''],['A','fl',0,0,'w'],['B','cor',0,1,'w'],['C','spin',0,1,'o'],['A','fl',1,0,'w'],['B','fl',0,1,'wj'],['C','lute',1,1,'o'],['A','spin',1,0,'w'],['B','cor',1,1,'wj'],['A','fl',1,1,'wj',1]]}})}
// ---- strumenti in più
Object.assign(Music,{
 // spinetta: corda pizzicata chiara, con l'ottava sopra
 spin(c,o,m,t,v){for(const[k,a]of[[0,1],[12,.32]]){const s=c.createBufferSource(),g=c.createGain(),h=c.createBiquadFilter();s.buffer=this.pluck(c,m+k);h.type='highshelf';h.frequency.value=1800;h.gain.value=9;g.gain.setValueAtTime(v*a,t);g.gain.setTargetAtTime(.0001,t+.5,.22);s.connect(h).connect(g).connect(o);s.start(t);s.stop(t+1.7)}},
 // organo portativo: canne dolci, attacco morbido
 organ(c,o,m,t,d,v){const f=440*Math.pow(2,(m-69)/12),g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.09);g.gain.setValueAtTime(v,t+Math.max(.1,d-.1));g.gain.linearRampToValueAtTime(.0001,t+d+.06);for(const[k,a]of[[1,1],[2,.42],[3,.1],[4,.12]]){const w=c.createOscillator(),q=c.createGain();w.frequency.value=f*k*(k===2?1.001:1);q.gain.value=a;w.connect(q).connect(g);w.start(t);w.stop(t+d+.1)}g.connect(o)},
 // cornetto: tra la voce e la tromba, con un vibrato che arriva tardi
 cor(c,o,m,t,d,v){const f=440*Math.pow(2,(m-69)/12),g=c.createGain(),l=c.createBiquadFilter(),lf=c.createOscillator(),lg=c.createGain(),e=Math.max(.1,d*.93);l.type='lowpass';l.Q.value=.5;l.frequency.setValueAtTime(f*2,t);l.frequency.linearRampToValueAtTime(f*3.6,t+.08);lf.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.setValueAtTime(0,t+Math.min(.28,d*.6));lg.gain.linearRampToValueAtTime(f*.005,t+Math.min(.7,d));lf.connect(lg);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.setValueAtTime(v*.85,t+Math.max(.06,e-.08));g.gain.linearRampToValueAtTime(.0001,t+e);for(const[ty,a]of[['sawtooth',.5],['triangle',.7]]){const w=c.createOscillator(),q=c.createGain();w.type=ty;w.frequency.value=f;lg.connect(w.frequency);q.gain.value=a;w.connect(q).connect(l);w.start(t);w.stop(t+e+.05)}lf.start(t);lf.stop(t+e+.05);l.connect(g).connect(o)},
 // diminuzioni: le note lunghe si riempiono di passaggi per gradi, come facevano i suonatori dell'epoca
 dimin(L,ch,R){const o=[],su=(d,q)=>{const a=accA(ch,q);return a[1]==='M'&&a[0]===7&&((Math.floor(d)%7)+7)%7===6?Math.floor(d)+.5:d};let q=0;L.forEach(([d,n],k)=>{const nx=L[k+1];if(!nx||d===null||nx[0]===null||n<2||n>6||R()<.16){o.push([d,n]);q+=n;return}
   const D=Math.floor(d),X=Math.floor(nx[0]);let c=D;o.push([d,1]);for(let j=1;j<n;j++){const r=n-j;let P=[c-1,c+1].filter(p=>Math.abs(p-X)<=r&&p>=-1&&p<=11);if(j%2===0&&P.length>1)P=P.sort((a,b)=>Math.abs(a-D)-Math.abs(b-D)).slice(0,1);c=P.length?P[Math.floor(R()*P.length)]:c+Math.sign(X-c);o.push([su(c,q+j),1])}q+=n});return o},
 // stende un brano a sezioni: voce, seconda voce, basso, accordi e percussioni
 partitura(T,R){const sc=MODES[T.mode],gr=d=>{const f=Math.floor(d),i=((f%7)+7)%7;return T.t+sc[i]+12*Math.floor(f/7)+(d>f?1:0)},ev=[];let t=0;
  T.f.forEach(([k,ld,dm,due,st,fin],pi)=>{const Z=T.S[k],e=Z.e,V=dm?this.dimin(Z.v,Z.ch,R):Z.v,len=Z.v.reduce((a,x)=>a+x[1],0),alto=Z.v.some(x=>x[0]>8),t0=t,ral=fin?len-Z.m*2:1e9,at=q=>t0+q*e+(q>ral?(q-ral)*e*.38:0),org=st.includes('o');
   let q=0;V.forEach(([d,n],j)=>{const a=at(q),dur=at(q+n)-a,q0=q;q+=n;if(d===null)return;let m=gr(d);const hu=(R()-.5)*.012,ac=q0%Z.m===0?1.08:.96;
     if(ld==='lute')ev.push([a,(c,o)=>this.lute(c,o,m,a+hu,.36*ac)]);
     else if(ld==='spin')ev.push([a,(c,o)=>this.spin(c,o,m+(alto?0:12),a+hu,.2*ac)]);
     else if(ld==='fl')ev.push([a,(c,o)=>this.flute(c,o,m+(alto?0:12),a+hu,dur,(alto?.2:.15)*ac)],[a,(c,o)=>this.lute(c,o,m,a+hu,.13)]);
     else ev.push([a,(c,o)=>this.cor(c,o,m+(alto||T.t>58?0:12),a+hu,dur,.13*ac)],[a,(c,o)=>this.lute(c,o,m,a+hu,.1)])});
   // seconda voce: la nota dell'accordo più vicina sotto la melodia
   if(due){let w=0;Z.v.forEach(([d,n])=>{const a=at(w),dur=at(w+n)-a,A=accA(Z.ch,w);w+=n;if(d===null||n<2)return;const m=gr(d);let b=0;for(let x=m-3;x>m-11&&!b;x--)if(accT(A,T.t).includes(((x%12)+12)%12))b=x;if(b)ev.push([a,(c,o)=>ld==='fl'?this.viella(c,o,b,a,dur*.95,.045):this.flute(c,o,b+(alto?0:12),a+.01,dur,.075)])})}
   // basso e accordi
   let w=0;const ult=Z.ch.length-1;Z.ch.forEach((A0,j)=>{const A=fin&&j===ult?[A0[0],'M',A0[2]]:A0,n=A[2],a=at(w),dur=at(w+n)-a,w0=w;w+=n;let b=T.t-24+A[0];while(b<38)b+=12;while(b>50)b-=12;const C=[];for(let x=T.t-8;x<T.t+5;x++)if(accT(A,T.t).includes(((x%12)+12)%12))C.push(x);
     ev.push([a,(c,o)=>this.viella(c,o,b,a,dur*.97,pi?.06:.045)],[a,(c,o)=>this.lute(c,o,b,a,.3)]);
     if(org){C.slice(0,3).forEach(x=>ev.push([a,(c,o)=>this.organ(c,o,x,a,dur*.98,.034)]))}
     const passo=Z.m===6?3:2;for(let x=0;x<n;x+=passo){const s=at(w0+x);if(x&&x%(passo*2)===0)ev.push([s,(c,o)=>this.lute(c,o,x%4||n<8?b:b+(b<45?7:-5),s,.2)]);
       if(Z.m===6){for(const y of[1,2])if(x+y<n){const s2=at(w0+x+y),g=C[(x+y)%C.length];ev.push([s2,(c,o)=>this.lute(c,o,g,s2,.1)])}}
       else if(x%4===2)C.slice(0,3).forEach((g,z)=>ev.push([s+z*.014,(c,o)=>this.lute(c,o,g,s+z*.014,.1)]));else if(!x&&n>4)C.slice(0,2).forEach((g,z)=>ev.push([s+z*.014,(c,o)=>this.lute(c,o,g,s+z*.014,.08)]))}
     if(fin&&j===ult)C.slice(0,4).forEach((g,z)=>ev.push([a+z*.05,(c,o)=>this.lute(c,o,g,a+z*.05,.2)]))});
   // tamburo, legnetti e sonagli
   for(let b=0;b<len/Z.m;b++){if(fin&&b>=len/Z.m-1)break;const dr=(x,y,v)=>{const a=at(b*Z.m+x);ev.push([a,(c,o)=>this.drum(c,o,a,y,v)])};if(st.includes('d')){dr(0,'b',.36);dr(3,'b',.2);dr(2,'s',.08);dr(5,'s',.1)}if(st.includes('w')){dr(0,'b',.26);if(Z.m===8){dr(4,'b',.14);dr(6,'s',.08)}else dr(4,'s',.07)}if(st.includes('j'))for(let x=0;x<Z.m;x+=Z.m===6?3:2)dr(x,'j',.045)}
   t=at(len)});
  ev.sort((a,b)=>a[0]-b[0]);return{ev,len:t+1.2}}});
function accA(ch,q){let a=0;for(const c of ch){if(q<a+c[2])return c;a+=c[2]}return ch[ch.length-1]}
const accT=(A,t)=>[0,A[1]==='M'?4:3,7].map(x=>(((t+A[0]+x)%12)+12)%12);
// gli strumenti chiamati dagli eventi passano dallo spostamento temporale quando il brano è dal vivo
{const raw={};for(const k of['lute','flute','viella','drum','spin','organ','cor'])raw[k]=Music[k];const live={score:Music.score};
 Music.score=function(id,seed){const self=this,S2=Object.create(this);for(const k in raw)S2[k]=function(c,o,...a){const off=self.off||0,i=k==='drum'?0:1;a[i]=Math.max(c.currentTime,a[i]+off);return raw[k].call(self,c,o,...a)};return live.score.call(S2,id,seed)}}
