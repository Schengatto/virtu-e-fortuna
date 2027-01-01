'use strict';
// LIVELLI da 1 a 10 per accampamenti, compagnie di ventura e città: decidono quanti uomini difendono o attaccano e quanto sono forti
function fasciaL(v){return v<3?0:v<6?1:v<9?2:3}
const vetC=c=>1+(c.t?.03:.055)*(c.v-1), nomeC=c=>c.t===2?COVN[c.l]:c.t?MERN[(c.x+c.z)%MERN.length]:CMPN[c.l];
// più uomini esperti: colpi e vita crescono insieme
function rinforza(u,f){u.vet=(u.vet||1)*f;u.max=Math.round(u.max*f);u.hp=Math.round(u.hp*f);return u}
const MBASE=[1,4,7,9.5];
function merR(c){const K=MERK[c.l],f=1+.13*(c.v-MBASE[c.l]),o={};for(const k in K)o[k]=Math.max(1,Math.round(K[k]*f));return o}
const MNEM={sword:'ksword',archer:'karch',pavis:'karch',strad:'kknight',halb:'kspear',xbow:'karch',knight:'kknight',organ:'kcata'};
function rosaM(c){const K=merR(c),L=[];for(const k in K)for(let i=0;i<K[k];i++)L.push(MNEM[k]);return L}
// chi c'è nel covo: ai livelli alti arrivano archibugi, spadoni e lanzichenecchi sbandati
function truppaC(c,i){if(c.t===2)return i===0&&c.v>3?'capo':i%3===1?'pirgun':'pirate';if(c.t){const L=rosaM(c);return L[i%L.length]}const v=c.v;return i===0&&v>2?'capo':v>7&&i%6===4?'barb':v>4&&i%5===2?'brute':v>6&&i%4===1?'pirgun':i%4===3?'bandarch':'bandit'}
// potenza: vita, corazza e danno al secondo in un solo numero, uguale per tutti così si può confrontare
const potK=(k,f=1)=>{const u=U[k];return Math.sqrt(u.hp*(1+(u.ar||0)*.07)*u.dmg/u.cd)*(u.rng>2?1.25:1)*f/3};
function potC(c){const n=c.left??campN(c);let p=0;for(let i=0;i<n;i++)p+=potK(truppaC(c,i),vetC(c));return Math.round(p)}
const potQ=q=>{const V=livQ(q),m=q.mil+(q.gar?S.foe.filter(u=>u.g===q.gar&&!u.dead).length:0);return Math.round(m*(potK('ksword')*3+potK('karch')*2+potK('kspear')+potK('kknight'))/7*(1.22+.066*V)+(2.2+.7*V)*14*clamp(q.hp/citHp(q),0,1))};
function potMia(){let p=0;for(const u of S.u)if(!u.dead&&!u.ally)p+=potK(u.k,Math.sqrt(attU(u.k)))*Math.sqrt(u.max/U[u.k].hp)*(u.mz&&u.vet?Math.sqrt(u.vet):1)*Math.sqrt(gradoM(u))*clamp(u.hp/u.max,0,1);return Math.round(p)}
function livBox(v,p,top=10){const m=potMia(),r=p/Math.max(1,m);return`<div class="livb"><i>${v}</i><span><b>Livello ${v} su ${top}</b><span class="lt">${Array.from({length:top},(_,i)=>`<u class="${i<v?'s':''}"></u>`).join('')}</span><small>Potenza <b>${p}</b>, il tuo esercito <b class="${r<.85?'pos':r<1.25?'':'neg'}">${m}</b></small></span></div>`}
// un covo nuovo nasce più forte con gli anni e con il prestigio del borgo
// i covi dei predoni arrivano al massimo al doppio del livello del castello, e in dieci anni il tetto sale un po' alla volta fino al triplo
// tetto dei covi: 10 di norma, 12 a Difficile, 15 a Leggendaria
const livTop=()=>S.diff==='epic'?15:S.diff==='hard'?12:10;
const covoK=()=>2+Math.min(1,yearsIn()/10),covoMax=()=>clamp(Math.round(Math.max(1,HL())*covoK()),1,livTop());
function livNuovo(){return clamp(1+yearsIn()*.8+presK()*3+Math.random()*2-.7,1,livTop())}
const livMax=()=>clamp(Math.floor(3+yearsIn()*1.2+presK()*4),3,livTop());
function livCampo(c,v){v=clamp(v,1,c.t?10:covoMax());if(v===c.v)return 0;c.v=v;const l=fasciaL(v);if(l!==c.l){c.l=l;if(c.m){sc.remove(c.m);c.m=null}}if(UI.camp===c&&UI.panel==='camp')UI.side(1);return 1}
const covoVicino=()=>{const s=seat();if(!s)return null;const c0=compB(s),x=bcx(s),z=bcz(s);return(S.cmp||[]).filter(c=>!c.t&&!c.g&&comp(c.x,c.z)===c0&&Math.hypot(c.x-x,c.z-z)<90).sort((a,b)=>b.v-a.v||Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0]||null};
// ---- assalti: le scorrerie partono dal covo più forte e la sua forza è quella del livello
{const P0=planWave;planWave=function(){P0();const w=S.wave;w.cmp=null;w.cv=0;if(w.kind!=='bandit'||S.tut)return;const c=covoVicino();if(!c)return;w.cmp=c;w.cv=c.v;w.sx=c.x;w.sz=c.z+3;w.sea=undefined;w.pow=(3.5+c.v*1.9)*(.6+.4*DIFF[S.diff].k);if(w.n===0)w.pow=Math.min(w.pow,7)};
 const S0=startWave;startWave=function(){const c=S.wave.kind==='bandit'||S.wave.mrc?S.wave.cmp:null,v=S.wave.mrc||S.wave.cv,n0=S.foe.length;S0();const m=S.wave.mrc;S.wave.mrc=0;S.wave.cmp=null;if(!v)return;const F={v,l:fasciaL(v),t:0},f=vetC(F);S.foe.slice(n0).forEach((u,i)=>{if(!m){const k=truppaC(F,i);if(k!==u.k){u.k=k;u.hp=u.max=U[k].hp}}rinforza(u,f)});S.wv.cv=v;if(c&&S.cmp?.includes(c)&&!m){S.wv.cmp=c;c.left=Math.ceil(campN(c)*.5)}};
 const E0=endWave;endWave=function(){const w=S.wv,c=w?.cmp;E0();if(!c||!S.cmp?.includes(c)||c.g)return;c.left=undefined;const pieno=preda(w)||w.oro>=1;if(w.killed>=w.n){if(livCampo(c,c.v-1))emit(CMPN[c.l]+' ha perso molti uomini e scende al livello '+c.v+'.','good',c.x,c.z)}else if(pieno&&livCampo(c,c.v+1))emit('Con il bottino il covo si rafforza e sale al livello '+c.v+'.','bad',c.x,c.z)};
 const N0=wname;wname=function(w=S.wave){return N0(w)+(w.cv?' di livello '+w.cv:'')}}
// ---- crescita di covi e città, e compagnie rimaste senza ingaggio
{const G0=gueSec;gueSec=function(){if(S.founded&&S.cmp)for(const c of[...S.cmp]){if(c.g)continue;if(!c.t&&c.v>covoMax()){c.left=undefined;livCampo(c,covoMax())}
   if(c.t){if(!c.ost&&!c.dec&&S.time>c.exp-3){c.dec=1;const s=seat();if(c.v>3&&s&&S.time>(S.peace||0)&&keep()&&!S.wv&&!S.wave.kind&&comp(c.x,c.z)===compB(s)&&Math.random()<.35){const w=S.wave;w.raid={n:w.n,last:w.last,at:w.at};w.kind='barb';w.realm=-1;w.trib=0;w.warned=0;w.mrc=c.v;w.cv=c.v;w.cmp=c;w.sx=c.x;w.sz=c.z+3;w.sea=undefined;w.pow=(4+c.v*1.7)*1.5*(.6+.4*DIFF[S.diff].k);w.mira=1;w.at=S.time+WARN();emit(nomeC(c)+' è rimasta senza ingaggio e marcia sul borgo per saccheggiarlo!','war',c.x,c.z);sfx('horn')}}continue}
   if(c.gr===undefined)c.gr=S.time+YEAR*(.8+Math.random()*.6);if(S.time>c.gr){c.gr=S.time+YEAR*(.8+Math.random()*.6);if(c.v<livMax()&&livCampo(c,c.v+1)&&c===covoVicino())emit(CMPN[c.l]+' attira altri sbandati e sale al livello '+c.v+'.','bad',c.x,c.z)}}
  G0();if(!S.founded)return;for(const q of S.cit||[]){if(q.war||q.vas||q.gar){q.gl=undefined;continue}if(q.gl===undefined)q.gl=S.time+YEAR*(1.6+Math.random()*1.4);if(S.time>q.gl){q.gl=undefined;if(livQ(q)<Math.min(citTop(),citL0(q.i)+2)){q.lv=livQ(q)+1;if(UI.cit===q&&UI.panel==='cit')UI.side(1)}}}}}
UI.acts.cmat=function(){const c=UI.camp;if(!c?.t||!S.cmp.includes(c))return;const L=S.u.filter(u=>!u.dead&&!u.brd&&!u.ally);if(!L.length)return say('non hai soldati');if(UI.cmz!==c){UI.cmz=c;setTimeout(()=>{UI.cmz=null;if(UI.panel==='camp')UI.side(1)},3500);UI.side(1);return}UI.cmz=null;c.ost=1;c.exp=S.time+YEAR;campGo(c,L);UI.side(1)};
// ---- cartellini sulla mappa: scudetto con il livello, verde se sei più forte, rosso se sei più debole
let potT=-1,potV=0;const potOra=()=>{const t=Math.floor(S.time);if(t!==potT){potT=t;potV=potMia()}return potV};
function scudetto(c,x,y,v,col){c.save();c.translate(x,y);c.beginPath();c.moveTo(-12,-13);c.lineTo(12,-13);c.lineTo(12,3);c.quadraticCurveTo(11,11,0,16);c.quadraticCurveTo(-11,11,-12,3);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=2;c.strokeStyle='#ffe9b0';c.stroke();c.fillStyle='#fff';c.font='800 15px "Alegreya Sans",sans-serif';const t=''+v,w=c.measureText(t).width;c.fillText(t,-w/2,5);c.restore()}
{const D0=drawTags;drawTags=function(c){D0(c);if(!S.founded||S.demo)return;const io=potOra(),col=p=>p<io*.85?'#4b7d32':p<io*1.25?'#b5761c':'#a32a1c';
  for(const q of S.cit||[]){if(!vicino(q.x,q.z,110))continue;const s=scr(q.x+.5,hAt(q.x,q.z)+7.5,q.z+.5);if(!s||s[0]<-80||s[0]>VW+80||s[1]<-10||s[1]>VH+20)continue;c.font='700 15px "Alegreya Sans",sans-serif';const w=c.measureText(CITD[q.i].isl).width+16;scudetto(c,s[0]-w/2-9,s[1]-12,livQ(q),q.vas||q.p===2?'#3d6a94':col(potQ(q)))}
  for(const q of S.cmp||[]){if(!vicino(q.x,q.z,75))continue;const s=scr(q.x+.5,hAt(q.x,q.z)+(q.t?2.7:2.9),q.z+.3);if(!s||s[0]<-80||s[0]>VW+80||s[1]<-10||s[1]>VH+20)continue;if(CAM.sd<48){const t=nomeC(q);c.font='700 15px "Alegreya Sans",sans-serif';const w=c.measureText(t).width+16,x=s[0]-w/2+9,y=s[1]-24;c.fillStyle='#2b1a0deb';c.fillRect(x,y,w,23);c.strokeStyle=q.t&&!q.ost?'#8fb7e0':'#d0603f';c.lineWidth=1.5;c.strokeRect(x,y,w,23);c.fillStyle='#fff3d6';c.fillText(t,x+8,y+17);scudetto(c,x-7,s[1]-12,q.v,col(potC(q)))}else scudetto(c,s[0],s[1]-12,q.v,col(potC(q)))}}}
