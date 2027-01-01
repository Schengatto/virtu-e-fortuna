// Lavoro, affitti e tende. Chi lavora versa l'affitto e un'imposta sulla paga; chi è senza lavoro paga l'affitto con i risparmi,
// poi finisce in tenda e dopo circa due anni emigra. Mezzo punto di felicità in meno ogni 2% di disoccupati.
const DIS_H=.25,DIS_T=[330,220,130],DIS_MIN=24,TEN_T=720; // secondi: un anno dura 360
const PAGHE={casa:1,serv:1,cibo:.9,mat:1,min:1.15,art:1.35,mil:1.2};
const disS=()=>S.dis||(S.dis={t:0,c:0,n:0,y:year(),e:0}),tende=()=>S.ten||(S.ten=[]),tenN=()=>S?.ten?S.ten.reduce((a,q)=>a+q[0],0):0;
const disN=()=>S.founded&&cnt('castle')?Math.max(0,S.free||0,tenN()):0;
const disPc=()=>{const p=POP();return p>0?Math.min(100,disN()/p*100):0};
const disHap=()=>-disPc()*DIS_H;
// quanti lavorano fra chi abita nelle case, e la paga media secondo il mestiere e il livello delle botteghe
function lavoro(){const casa=Math.max(1,S.wf-tenN()),occ=clamp((S.wf-(S.free||0))/casa,0,1);let n=S.jw.b+S.jw.p+S.army,p=(S.jw.b+S.jw.p)*.8+S.army*1.1;for(const b of S.b)if(b.w>0&&!b.o){n+=b.w;p+=b.w*(PAGHE[B[b.t].act]||1)*(1+.12*b.l)}return{occ,paga:n>0?p/n:1}}
// quota al minuto di una casa: affitto secondo il tipo di casa, imposta secondo le paghe
// le case migliori rendono di più a testa, ma meno che in proporzione al rango di chi ci abita
const AFF_K=[1,.6,.45,.35],IMP_K=[1,.85,.75,.65];
const affittoDi=(b,tm)=>b.n*TIERS[b.l].tax*.486*AFF_K[b.l]*(.35+b.sat*.65)*tm,impostaDi=(b,tm,L)=>b.n*TIERS[b.l].tax*.632*IMP_K[b.l]*(.35+b.sat*.65)*tm*L.occ*L.paga*quotaA()/.77;
const casePiene=()=>S.b.filter(b=>b.t==='house'&&b.grow>=1&&b.con>=0&&b.n<TIERS[b.l].cap-.99);
function rientra(k){let r=k;const T=tende();for(let i=T.length;i--&&r>0;){const q=Math.min(r,T[i][0]);T[i][0]-=q;r-=q;if(T[i][0]<=0)T.splice(i,1)}let n=k-r;for(const b of casePiene()){if(n<=0)break;const q=Math.min(n,Math.floor(TIERS[b.l].cap-b.n));if(q>0){b.n+=q;n-=q}}if(n>0)S.camp+=n}
const avvisa=(k,m,f,x,z)=>{const o=avvisa.t||(avvisa.t={});if(S.time-(o[k]??-999)<75&&S.time>=(o[k]??0))return;o[k]=S.time;emit(m,f,x,z)};
function disSec(){const d=disS(),n=disN(),y=year(),T=tende();if(d.y!==y){d.y=y;d.e=0}
  // un posto che si libera va anche a chi sta in tenda
  let t=tenN();if(t>0&&n<d.n){const k=Math.min(t,Math.ceil((d.n-n)*t/Math.max(1,d.n)));rientra(k);avvisa('r',k===1?'Un abitante delle tende ha trovato lavoro e torna in una casa.':k+' abitanti delle tende hanno trovato lavoro e tornano in una casa.','good');t=tenN()}
  const c=Math.max(0,n-t);if(n>d.n&&d.n>0)d.t*=d.n/n;d.n=n;if(c<1)d.t=0;else d.t++; // i nuovi disoccupati abbassano l'attesa media
  if(S.demo||fighting())return;for(const q of T)q[1]++;if(POP()<=DIS_MIN)return;
  // due anni in tenda bastano: si parte
  for(let i=T.length;i--;)if(T[i][1]>=TEN_T&&POP()-T[i][0]>=DIS_MIN){const k=T[i][0];T.splice(i,1);d.e+=k;const p=S.b.find(b=>b.t==='port')||seat();if(p){partono(p,k);avvisa('e',k===1?'Dopo due anni in tenda un abitante emigra in cerca di fortuna.':'Dopo due anni in tenda '+k+' abitanti emigrano in cerca di fortuna.','bad',bcx(p),bcz(p))}}
  if(c<1||d.t<DIS_T[S.tax]||(d.c=(d.c||0)-1)>0)return;d.c=14+Math.random()*8;
  let k=clamp(Math.ceil(c*.05),1,8),via=0,da=null;for(const b of S.b.filter(b=>b.t==='house'&&b.grow>=1&&b.n>=2).sort((a,b)=>b.l-a.l||a.hap-b.hap)){while(k>0&&b.n>=2&&via<POP()-DIS_MIN){b.n--;k--;via++;da=da||b}if(k<=0)break}
  if(!via)return;T.push([via,0]);avvisa('t',via===1?'Un disoccupato non riesce più a pagare l’affitto e si sposta in una tenda.':via+' disoccupati non riescono più a pagare l’affitto e si spostano nelle tende.','bad',bcx(da),bcz(da))}
function partono(b,n){const q=doorOf(b),D0=cellF(q[0],q[1],46),s=gateway(D0,q[0],q[1]);if(!s)return;const D=cellF(s[0],s[1],48);if(D.g(q[0],q[1])>1e8)return;
  for(let i=0;i<Math.min(n,5);i++)S.trv.push({k:'emi',D,x:q[0]+.3+Math.random()*.4,z:q[1]+.3+Math.random()*.4,gx:s[0],gz:s[1],ry:0,ph:Math.random()*6,dl:i*.8,t:0,ty:[0,1,5,2,0][i],o:(Math.random()-.5)*.5})}
// i forestieri evitano un borgo dove il lavoro manca già
const richiamo=()=>POP()<=40?1:tenN()>=1?0:clamp(1.5-disPc()/25,.1,1);
// salvataggio e lettura, con valori controllati
const disPack=()=>{const d=disS();return[d.t,d.n,d.y,d.e].map(v=>Math.round(v))},tenPack=()=>tende().map(q=>q.map(Math.round));
function disLoad(a,T){S.dis=null;S.ten=[];avvisa.t={};const d=disS(),ok=v=>Array.isArray(v)&&v.every(Number.isFinite);if(ok(a)&&a.length===4){d.t=clamp(a[0],0,1e6);d.n=clamp(a[1],0,1e5);d.y=y0(a[2]);d.e=clamp(a[3],0,1e5)}if(Array.isArray(T))for(const q of T.slice(0,400))if(ok(q)&&q.length===2&&q[0]>0)S.ten.push([Math.min(q[0],1e4),clamp(q[1],0,TEN_T)])}
const mesiT=s=>{const m=Math.max(1,Math.ceil(s/30));return m===1?'un mese':m+' mesi'};
// riquadro nella scheda Popolo
function disBox(){const n=Math.floor(disN()),t=Math.floor(tenN()),p=disPc(),f=S.fin||{},d=disS(),r=DIS_T[S.tax]-d.t,riga=(a,b,k='')=>`<div class="row"><span class="f">${a}</span><b class="${k}">${b}</b></div>`;
  let h=`<h3>Lavoro e affitti</h3><div class="box">${riga('Affitti incassati','+'+c1(f.aff||0)+'/min','pos')}${riga('Imposte sulle paghe','+'+c1(f.imp||0)+'/min','pos')}`;
  if(n)h+=riga('Senza lavoro',n+' ('+Math.round(p)+'%)')+riga('Effetto sulla felicità','−'+(p*DIS_H).toFixed(1).replace('.',','),'neg');if(t)h+=riga('In tenda',t,'neg')+riga('I primi emigrano fra',mesiT(TEN_T-Math.max(0,...S.ten.map(q=>q[1]))));if(d.e)h+=riga('Emigrati quest’anno',d.e);
  h+='</div><p>Chi lavora versa l’affitto, che cresce con il tipo di casa, e un’imposta sulla paga, più alta nelle botteghe migliori.';
  if(n)h+=POP()<=DIS_MIN?' Il borgo è ancora piccolo e nessuno pensa a partire.':(n-t<1?'':r>0?' I disoccupati pagano l’affitto con i risparmi, che bastano ancora per circa '+mesiT(r)+'.':' I risparmi dei disoccupati sono finiti e le famiglie si spostano nelle tende.')+' In tenda si resiste due anni, poi si emigra.';return h+'</p>'}
// scuole militari: chi ci lavora insegna, e con meno istruttori le reclute imparano più lentamente
const istr=b=>.3+.7*Math.min(1,(b.w||0)/Math.max(1,lvW(b))),nomeL=b=>b.t==='siege'?'Fonditori':TRAIN(b).length&&b.t!=='castle'?'Istruttori':'Lavoratori';
const istrP=b=>nomeL(b)==='Lavoratori'?'':`<p>${b.t==='siege'?'I fonditori costruiscono i cannoni':'Gli istruttori insegnano alle reclute'} e non vanno in battaglia. I soldati si prendono fra gli abitanti liberi. Ora si lavora al <b>${Math.round(istr(b)*100)}%</b> della velocità${b.w<lvW(b)?', con '+lvW(b)+(b.t==='siege'?' fonditori':' istruttori')+' si arriva al 100%':''}.</p>`;
