// Chi non trova lavoro: pesa sull'umore del borgo e, dopo mesi di tasse senza paga, se ne va.
// mezzo punto di felicità in meno ogni 2% di abitanti disoccupati; attesa in secondi secondo le tasse (un anno dura 360)
const DIS_H=.25,DIS_T=[330,220,130],DIS_MIN=24;
const disS=()=>S.dis||(S.dis={t:0,c:0,n:0,y:year(),e:0});
const disN=()=>S.founded&&cnt('castle')?Math.max(0,S.free||0):0;
const disPc=()=>{const p=POP();return p>0?Math.min(100,disN()/p*100):0};
const disHap=()=>-disPc()*DIS_H;
function disSec(){const d=disS(),n=disN(),y=year();if(d.y!==y){d.y=y;d.e=0}
  if(n<1){d.t=0;d.n=0;return}if(n>d.n&&d.n>0)d.t*=d.n/n;d.n=n;d.t++; // i nuovi arrivati abbassano l'attesa media
  if(S.demo||fighting()||S.plague>0||d.t<DIS_T[S.tax]||POP()<=DIS_MIN)return;if((d.c=(d.c||0)-1)>0)return;d.c=14+Math.random()*8;
  let k=Math.min(clamp(Math.ceil(n*.05),1,8),Math.floor(POP()-DIS_MIN)),via=0;const H=S.b.filter(b=>b.t==='house'&&b.grow>=1&&b.n>=2).sort((a,b)=>a.l-b.l||a.hap-b.hap);
  let da=null;for(const b of H){while(k>0&&b.n>=2&&via<8){b.n--;k--;via++;da=da||b}if(k<=0)break}if(!via)return;d.e+=via;partono(da,via);
  if(S.time-(disSec.m??-999)>75){disSec.m=S.time;emit(via===1?'Un abitante senza lavoro non riesce più a pagare le tasse e lascia il borgo.':via+' abitanti senza lavoro non riescono più a pagare le tasse e lasciano il borgo.','bad',bcx(da),bcz(da))}}
function partono(b,n){const q=doorOf(b),D0=cellF(q[0],q[1],46),s=gateway(D0,q[0],q[1]);if(!s)return;const D=cellF(s[0],s[1],48);if(D.g(q[0],q[1])>1e8)return;
  for(let i=0;i<Math.min(n,5);i++)S.trv.push({k:'emi',D,x:q[0]+.3+Math.random()*.4,z:q[1]+.3+Math.random()*.4,gx:s[0],gz:s[1],ry:0,ph:Math.random()*6,dl:i*.8,t:0,ty:[0,1,5,2,0][i],o:(Math.random()-.5)*.5})}
// salvataggio e lettura, con valori controllati
const disPack=()=>{const d=disS();return[d.t,d.n,d.y,d.e].map(v=>Math.round(v))};
function disLoad(a){S.dis=null;const d=disS();if(Array.isArray(a)&&a.length===4&&a.every(Number.isFinite)){d.t=clamp(a[0],0,1e6);d.n=clamp(a[1],0,1e5);d.y=y0(a[2]);d.e=clamp(a[3],0,1e5)}}
// riquadro nella scheda Popolo
function disBox(){const n=Math.floor(disN()),p=disPc();if(n<1)return'';const d=disS(),r=DIS_T[S.tax]-d.t,pv=POP()<=DIS_MIN;
  return`<div class="box"><div class="row"><span class="f">Senza lavoro</span><b>${n} (${Math.round(p)}%)</b></div><div class="row"><span class="f">Effetto sulla felicità</span><b style="color:var(--bad)">−${(p*DIS_H).toFixed(1).replace('.',',')}</b></div>${d.e?`<div class="row"><span class="f">Partiti quest’anno</span><b>${d.e}</b></div>`:''}</div><p>${pv?'Il borgo è ancora piccolo e nessuno pensa a partire.':r>0?'Chi resta senza lavoro lascerà il borgo fra circa '+Math.max(1,Math.ceil(r/30))+' mesi.':'I disoccupati non riescono più a pagare le tasse e stanno lasciando il borgo.'} Con tasse leggere resistono più a lungo.</p>`}
