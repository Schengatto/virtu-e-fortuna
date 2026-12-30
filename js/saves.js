// Salvataggi: slot nel localStorage del browser, automatici a rotazione, esportazione e importazione su file
const SLOTS=['1','2','3','4','5','6'], SKEY={auto:'bc_save',back:'bc_back',prev:'bc_prev'}; // bc_save resta la chiave storica dell'automatico
const skey=k=>SKEY[k]||'bc_slot_'+k;
// i salvataggi di prima contavano gli anni dal 1450
const y0=y=>+y>=1450?+y-1450:+y||0;
const Store={get(k){try{return JSON.parse(localStorage.getItem(skey(k)))}catch(e){return null}},set(k,o){try{localStorage.setItem(skey(k),JSON.stringify(o));return''}catch(e){return e?.name==='QuotaExceededError'?'lo spazio del browser è pieno: elimina o esporta uno slot':'il browser non permette di salvare: esporta la partita su file'}},del(k){try{localStorage.removeItem(skey(k))}catch(e){}}};
let DL=null;(async()=>{try{DL=await window.claude?.use?.('downloads')||null;if(UI.saveOpen)UI.saves()}catch(e){}})();
function shotOf(){try{rend.render(sc,cam);const c=document.createElement('canvas');c.width=192;c.height=112;const w=cv.width,h=cv.height,r=Math.min(w/192,h/112);c.getContext('2d').drawImage(cv,(w-192*r)/2,(h-112*r)/2,192*r,112*r,0,0,192,112);return c.toDataURL('image/jpeg',.62)}catch(e){return''}}
const metaOf=()=>({n:S.name,p:Math.round(POP()),h:HL(),y:year(),s:season(),d:S.diff,m:Math.round(S.time/60),g:Math.round(S.gold)});
function record(shot){return{app:'borgo-e-corona',t:Date.now(),m:metaOf(),i:shot?shotOf():'',j:pack()}}
const gid=j=>{try{return JSON.parse(j).gid||''}catch(e){return''}};
function saveGame(force){if(!PLAY||S.demo||S.over)return'';const old=Store.get('auto'),o=record(1);
  // un'altra partita nell'automatico non va persa: passa a "partita precedente"; ogni 5 minuti si tiene una copia di riserva
  if(old&&gid(old.j)!==(S.gid||''))Store.set('prev',old);else if(old&&(Date.now()-(Store.get('back')?.t||0)>3e5||gid(Store.get('back')?.j)!==(S.gid||'')))Store.set('back',old);
  let e=Store.set('auto',o);if(e){Store.del('back');e=Store.set('auto',o)}
  if(CLOUD&&(force||Date.now()-(saveGame.c||0)>60000)&&!saveGame.b){saveGame.c=Date.now();saveGame.b=1;CLOUD.set({t:o.t,j:o.j}).catch(()=>{}).finally(()=>saveGame.b=0)}
  if(e&&!saveGame.w){saveGame.w=1;emit(e[0].toUpperCase()+e.slice(1)+'.','bad')}return e}
function autoRec(){const l=Store.get('auto'),c=cloudSave;return!l?.j?c:!c?.j?l:c.t>l.t+2000?c:l}
const bestSave=()=>autoRec()?.j;
// un file importato è dato estraneo: si accettano solo chiavi, parole semplici e numeri previsti
function checkSave(j){if(typeof j!=='string'||j.length>3e6)throw 0;const d=JSON.parse(j);if(!d||(d.v!==1&&d.v!==2)||!Number.isFinite(d.seed)||!Array.isArray(d.b)||!Array.isArray(d.road)||!Object.hasOwn(DIFF,d.diff)||typeof d.name!=='string'||d.name.length>40)throw 0;
  const walk=(o,k)=>{if(typeof o==='string'){if(k!=='name'&&!/^\w{0,24}$/.test(o))throw 0}else if(o&&typeof o==='object')for(const q in o){if(!Array.isArray(o)&&(!/^\w{1,24}$/.test(q)||q==='__proto__'||q==='constructor'))throw 0;walk(o[q],q)}};walk(d,'');
  if((d.founded===undefined&&!d.b.some(b=>b[1]==='castle'))||(d.founded&&!d.b.length)||d.b.some(b=>!Object.hasOwn(B,b[1]))||(d.u||[]).some(u=>!Object.hasOwn(U,u[0])))throw 0;return d}
function parseImport(txt){txt=txt.trim();let o;try{o=JSON.parse(txt)}catch(e){o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(txt),c=>c.charCodeAt(0))))}
  const j=typeof o.j==='string'?o.j:JSON.stringify(o),d=checkSave(j);let hall=Math.max(-1,...d.b.filter(b=>(b[1]==='hall'||b[1]==='castle')&&!(b[15]&&!b[15][0])).map(b=>b[5]|0));hall=hall>=0?hall+1:d.founded===undefined?1:0;const N0=v=>Number.isFinite(+v)?Math.round(+v):0;
  return{app:'borgo-e-corona',t:Number.isFinite(o.t)?o.t:Date.now(),i:typeof o.i==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.i)&&o.i.length<6e4?o.i:'',j,m:{n:d.name,p:(Array.isArray(d.pop)?d.pop:[]).reduce((a,b)=>a+N0(b),N0(d.camp||0)),h:hall,y:year(N0(d.time)),s:Math.floor(N0(d.time)/SEASON_LEN)%4,d:d.diff,m:Math.round(N0(d.time)/60),g:N0(d.gold)}}}
const fromJ=r=>{if(!r?.j)return null;if(r.m)return r;try{return{...parseImport(r.j),t:r.t}}catch(e){return null}};
const recOf=k=>k==='now'?record(1):k==='auto'?fromJ(autoRec()):fromJ(Store.get(k));
function loadRec(r){if(!r?.j)return'salvataggio non trovato';if(PLAY&&!S.over)saveGame();try{load(r.j);startPlay();if(['ita','it2','it3'].includes(W.map))emit('Questa partita usa la vecchia mappa. Per la nuova Italia con le terre confinanti inizia una nuova partita.','');return''}catch(e){console.error(e);showTitle();return'questo salvataggio è danneggiato'}}
const fileName=r=>'Virtus et Fortuna - '+(r.m.n.replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'partita')+' - anno '+r.m.y+'.json';
const b64=s=>{const u=new TextEncoder().encode(s);let o='';for(let i=0;i<u.length;i+=8192)o+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(o)};
async function exportRec(k){const r=recOf(k);if(!r)return;const note=t=>{UI.svNote=t;UI.saves()};
  if(window.APK&&window.VF?.salva){window.appSalvato=ok=>note(ok?'Partita esportata: conserva il file, potrai reimportarlo da qualsiasi dispositivo.':'Esportazione annullata.');VF.salva(fileName(r),JSON.stringify(r));return}
  if(DL)try{await DL.save({filename:fileName(r),data:JSON.stringify(r)});return note('Partita esportata: conserva il file, potrai reimportarlo da qualsiasi dispositivo.')}catch(e){if(e?.code==='declined')return note('Esportazione annullata.');if(e?.code==='rate_limited')return note('C’è già una richiesta aperta: riprova tra poco.')}
  UI.svCode=b64(JSON.stringify(r));note('Qui non si può scaricare il file: copia il codice qui sotto, vale come un salvataggio.')}
function importTxt(t){let r;try{r=parseImport(t)}catch(e){UI.svNote='File non riconosciuto: serve un salvataggio di Virtus et Fortuna.';sfx('err');return UI.saves()}
  const k=SLOTS.find(k=>!Store.get(k));if(!k){UI.svImp=r;UI.svNote='«'+r.m.n+'» è valida ma gli slot sono pieni: scegli dove metterla con «Sostituisci», oppure caricala subito.';return UI.saves()}
  const e=Store.set(k,r);UI.svNote=e?e[0].toUpperCase()+e.slice(1)+'.':'«'+r.m.n+'» importata nello slot '+k+'.';sfx(e?'err':'up');UI.saves()}
UI.saves=function(){this.saveOpen=1;const play=PLAY&&!S.over&&!S.tut,ask=this.svAsk||'';
  const row=(k,t)=>{const r=recOf(k),man=!SKEY[k],bt=(a,l,c='',q=a+k)=>`<button data-a="sv" data-v="${a}" data-k="${k}" class="${c}">${ask===q?'Confermi?':l}</button>`;if(!r)return man?`<div class="slot emp"><div class="sh"></div><div class="f"><b>Slot ${k}</b><br><small>Vuoto</small></div>${this.svImp?bt('put','Metti qui','pri'):play?bt('save','Salva qui','pri'):''}</div>`:'';
    const m=r.m;return`<div class="slot"><div class="sh">${r.i?`<img src="${r.i}" alt="">`:''}</div><div class="f"><b>${esc(m.n)}</b> <small>${t}</small><br><small>${SEASONS[m.s]||''}, anno ${y0(m.y)}, ${+m.p} abitanti, castello ${+m.h}, ${DIFF[m.d].n.toLowerCase()}<br>${new Date(r.t).toLocaleString('it',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}, ${+m.m} min di gioco</small></div><div class="sb">${this.svImp&&man?bt('put','Sostituisci','pri'):bt('load','Carica','pri')}${play&&man&&!this.svImp?bt('save','Sovrascrivi'):''}${bt('exp','Esporta')}${man||k==='prev'?bt('del','Elimina'):''}</div></div>`};
  const y=$('modal').firstElementChild.scrollTop;this.modal(`<h2>Partite salvate</h2><p>${play?'Gli slot restano in questo browser. ':'Scegli da dove riprendere. '}Per cambiare dispositivo, o per sicurezza, esporta il file.</p>${this.svNote?`<p class="box" role="status"><b>${esc(this.svNote)}</b></p>`:''}
  <div class="act">${play?'<button data-a="sv" data-v="exp" data-k="now">Esporta la partita in corso</button>':''}<button data-a="sv" data-v="file">Importa da file</button>${this.svImp?'<button class="pri" data-a="sv" data-v="impl">Carica subito quella importata</button>':''}</div>
  ${SLOTS.map(k=>row(k,'slot '+k)).join('')}<h3 class="svh">Automatici</h3>${row('auto','ultimo automatico')}${row('back','copia di riserva')}${row('prev','partita precedente')}${recOf('auto')?'':'<p>La partita si salva da sola ogni 30 secondi.</p>'}
  <details ${this.svCode?'open':''}><summary>Codice da copiare o incollare</summary><textarea id="code" spellcheck="false" aria-label="Codice della partita"></textarea><div class="act"><button data-a="sv" data-v="cpy">Copia</button><button data-a="sv" data-v="pst">Importa dal codice</button></div></details><div class="act"><button data-a="sv" data-v="close">${play?'Torna al gioco':'Chiudi'}</button></div>`);
  if(this.svCode)$('code').value=this.svCode;$('modal').firstElementChild.scrollTop=y};
function svAct(v,k){const sure=()=>{const q=v+k;if(UI.svAsk===q){UI.svAsk='';return 1}UI.svAsk=q;UI.saves();return 0};
  const done=t=>{UI.svNote=t;UI.saves()};
  if(v==='close'){UI.saveOpen=0;UI.svNote=UI.svCode=UI.svAsk='';UI.svImp=null;UI.closeM();if(!PLAY)contBtn();else if(S.over)UI.end(0);return}
  if(v==='file'){const f=$('impf');f.value='';return f.click()}
  if(v==='exp')return exportRec(k);
  if(v==='save'){if(Store.get(k)&&!sure())return;const e=Store.set(k,record(1));sfx(e?'err':'goal');return done(e?e[0].toUpperCase()+e.slice(1)+'.':'Salvata nello slot '+k+'.')}
  if(v==='put'){if(Store.get(k)&&!sure())return;const e=Store.set(k,UI.svImp);if(!e)UI.svImp=null;return done(e?e[0].toUpperCase()+e.slice(1)+'.':'Importata nello slot '+k+'.')}
  if(v==='del'){if(!sure())return;Store.del(k);return done('Salvataggio eliminato.')}
  if(v==='load'||v==='impl'){const r=v==='impl'?UI.svImp:recOf(k);UI.saveOpen=0;UI.svNote=UI.svCode=UI.svAsk='';UI.svImp=null;UI.closeM();busy('Si riapre la partita…',()=>{const e=loadRec(r);if(e){UI.svNote=e[0].toUpperCase()+e.slice(1)+'.';UI.saves()}else emit('Partita caricata.','good')});return}
  if(v==='cpy'){const t=$('code');if(!t.value&&PLAY)t.value=b64(JSON.stringify(record(0)));t.select();navigator.clipboard?.writeText(t.value).then(()=>{UI.svCode='';done('Codice copiato.')},()=>{});return}
  if(v==='pst')return importTxt($('code').value)}
$('impf').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(f.size>4e6)return importTxt('');f.text().then(importTxt)});
{const m=$('modal');m.addEventListener('dragover',e=>{if(UI.saveOpen)e.preventDefault()});m.addEventListener('drop',e=>{if(!UI.saveOpen)return;e.preventDefault();e.dataTransfer.files[0]?.text().then(importTxt)})}
