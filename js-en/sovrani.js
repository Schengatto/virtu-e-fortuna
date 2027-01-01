// Volti dei sovrani in icons/sovrani: chi non ha un ritratto dipinto resta una figura modellata
const SOV=new Set('venezia milano napoli genova torino mantova bologna lucca siena perugia rimini ferrara urbino ancona aquila taranto palermo cagliari trento ragusa papa imp sar ribelle'.split(' ')),sovImg=k=>SOV.has(k)?'icons/sovrani/'+k+'.webp':k==='firenze'?'data:image/webp;base64,'+RITR.lorenzo:'';
{const P0=portrait;portrait=c=>{const k=c&&c.r&&c.r.startsWith('v_')&&c.r.slice(2),s=k&&sovImg(k);return s?`<img class="por" src="${s}" alt="" draggable="false">`:P0(k?{r:'x_ambasciatrice'}:c)}}
for(const k in TECH)TECH[k].i='s:'+k;
// scene dipinte in icons/scene: in testa alle finestre, oppure come cartolina che passa senza fermare il gioco
const scnH=k=>k?`<div class="scn"><img src="icons/scene/${k}.webp" alt="" draggable="false"></div>`:'';
let cartT=0;
// ogni cartolina si vede una volta per partita; quelle già viste stanno con gli ospiti incontrati, che si salvano
function cartolina(k,t){if(!PLAY||!S||S.demo||S.tut||document.body.classList.contains("you"))return;const L=S.vt?.met,id='sc_'+k;if(!L||L.includes(id))return;L.push(id);let e=$('cart');if(!e){e=document.createElement('button');e.id='cart';e.onclick=()=>{e.classList.add('hid');document.body.classList.remove('cv')};document.body.append(e)}
  const m=new Image();m.onload=()=>{e.replaceChildren(m,Object.assign(document.createElement('b'),{textContent:t}));e.className='';document.body.classList.add('cv');clearTimeout(cartT);cartT=setTimeout(()=>e.onclick(),7500)};m.alt='';m.src='icons/scene/'+k+'.webp'}
// volti delle truppe in icons/truppe; i soldati dei regni nemici condividono un ritratto, chi non ne ha resta una figura modellata
const TRU=new Set('militia spear sword knight archer xbow cata guard halb pavis strad organ capo bandit bandarch barb brute viking berserk pirate pirgun rebel rebela ksword'.split(' ')),TRUA={kspear:'ksword',karch:'ksword',kknight:'ksword',kcata:'cata'};
const truI=k=>{const t=TRUA[k]||k;return TRU.has(t)?'icons/truppe/'+t+'.webp':uico(k)};
// cornice dorata delle schede: resta ferma mentre il contenuto scorre, quindi segue la misura visibile del riquadro
if(window.ResizeObserver){const oc2=e=>{const c=getComputedStyle(e);for(const[k,v]of[['cfh',e.clientHeight],['cft',parseFloat(c.paddingTop)],['cfl',parseFloat(c.paddingLeft)],['cfr',parseFloat(c.paddingRight)]])e.style.setProperty('--'+k,v+'px')},ro2=new ResizeObserver(L=>{for(const q of L)if(q.target.clientHeight)oc2(q.target)});for(const e of[$('side'),$('modal').firstElementChild])ro2.observe(e)}
// immagini pronte prima che servano: subito i volti delle fazioni e la mappa del caricamento, poi il resto poche alla volta
const PRE=new Map(),preImg=u=>{let m=PRE.get(u);if(!m){m=new Image();PRE.set(u,m);m.p=new Promise(r=>{m.onload=()=>(m.decode?m.decode().catch(()=>{}):Promise.resolve()).then(r);m.onerror=()=>{PRE.delete(u);r()}});m.src=u}return m.p};
function precarica(){if(precarica.v)return;precarica.v=1;const F=Object.keys(FAZ).map(sovImg).filter(Boolean),d=(c,L)=>L.map(k=>'icons/'+c+'/'+k+'.webp'),
  R=[...d('pagine',[0,1,2,3,4,'scheda']),...d('scene','sbarco castello assedio alleanza incendio peste ribellione pirati prestito vassallo vittoria sconfitta magnifico principe banchiere paciere insolvente crisi lega cantiere'.split(' ')),...d('truppe',[...TRU]),...d('saperi',[...Object.keys(TECH),'e_fuoco','e_peste','e_gelo','e_rivolta']),...d('sovrani',[...SOV])];
  Promise.all([...F,...d('schermate',['mappa'])].map(preImg)).then(async()=>{for(let i=0;i<R.length;i+=4)await Promise.all(R.slice(i,i+4).map(preImg))})}
