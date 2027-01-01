'use strict';
// MEDAGLIE: obiettivi che valgono per tutte le partite, conservati nel browser. Le immagini stanno in icons/medaglie, una per ogni nome
const viz=()=>(S.cit||[]).filter(q=>q.vas).length;
const MED=[
 ['allievo','Apprendista','Completa il tutorial.'],
 ['porto','Terra in vista','Fonda il tuo primo porto.',()=>S.founded],
 ['castello','La prima pietra','Costruisci il castello.',()=>HL()>=1],
 ['borgo','Un borgo vero','Raggiungi 50 abitanti.',()=>[POP(),50]],
 ['citta','Cittadini','Raggiungi 200 abitanti.',()=>[POP(),200]],
 ['metropoli','La grande città','Raggiungi 500 abitanti.',()=>[POP(),500]],
 ['signore','Il signore del castello','Porta il castello al livello 3.',()=>[HL(),3]],
 ['principe','Il principe','Porta il castello al livello 5.',()=>[HL(),5]],
 ['banchiere','Il banchiere','Accumula 10.000 monete.',()=>[S.gold,1e4]],
 ['armatore','L’armatore','Possiedi quattro navi.',()=>[S.fl.length,4]],
 ['feudo','Oltre il mare','Fonda un secondo feudo.',()=>S.b.some(b=>b.t==='outpost'&&b.grow>=1)],
 ['studioso','Lo studioso','Scopri 10 saperi.',()=>[Object.keys(S.tech).length,10]],
 ['umanista','L’umanista','Scopri 45 saperi.',()=>[Object.keys(S.tech).length,45]],
 ['mecenate','Il mecenate','Accogli a corte tre talenti.',()=>[S.court.length,3]],
 ['battesimo','Battesimo del fuoco','Respingi il primo attacco.',()=>S.won>=1],
 ['baluardo','Il baluardo','Respingi 15 attacchi nella stessa partita.',()=>[S.won,15]],
 ['intatto','Nemmeno un graffio','Abbatti tutti gli assalitori senza perdere un edificio.'],
 ['condottiero','Il condottiero','Comanda 50 soldati.',()=>[S.u.filter(u=>!u.dead&&!u.ally).length,50]],
 ['alleato','Parola data','Stringi un’alleanza con un regno o una città.',()=>S.pact.some(p=>p===2)||(S.cit||[]).some(q=>q.p===2)],
 ['vassallo','Il primo vassallo','Rendi vassalla una città.',()=>viz()>=1],
 ['egemone','L’ago della bilancia','Rendi vassalle cinque città.',()=>[viz(),5]],
 ['meraviglia','La meraviglia','Costruisci un colosso, un tempio, un anfiteatro o la meraviglia della tua città.',()=>S.b.some(b=>['colosso','tempio','anfiteatro',...GLO_M].includes(b.t)&&b.grow>=1)],
 ['splendore','Splendore d’Italia','Raggiungi 1050 punti di prestigio.',()=>[S.founded?prestige(-1):0,1050]],
 ['corona','La corona','Vinci la partita e conquista la corona.',()=>S.crown]];
const Medaglie=window.Medaglie={v:null,
 let(){if(!this.v){try{const o=JSON.parse(localStorage.getItem('bc_med'));this.v=o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){this.v={}}}return this.v},
 n(){const v=this.let();return MED.filter(m=>v[m[0]]).length},
 dai(...K){const v=this.let(),L=K.filter(k=>!v[k]&&MED.some(m=>m[0]===k));if(!L.length)return;for(const k of L)v[k]=Date.now();try{localStorage.setItem('bc_med',JSON.stringify(v))}catch(e){}this.avviso(L);btnMed()},
 // un avviso discreto: una riga fra i messaggi, senza suono, che non blocca i tocchi. Aspetta la fine di battaglie, finestre e schede aperte.
 // Più medaglie insieme, per esempio aprendo una vecchia partita, danno una riga sola
 coda:[],
 nuove(){if(!this.nv){try{const o=JSON.parse(localStorage.getItem('bc_medn'));this.nv=Array.isArray(o)?o:[]}catch(e){this.nv=[]}}return this.nv},
 segna(L){this.nv=L;try{localStorage.setItem('bc_medn',JSON.stringify(L))}catch(e){}document.body.classList.toggle('mnew',!!L.length)},
 avviso(L){this.segna([...new Set([...this.nuove(),...L])]);if(PLAY)this.coda.push(...L)},
 libero(){const c=document.body.classList,l=$('log');return PLAY&&!S.wv&&!S.over&&!UI.mode&&!UI.techOpen&&!UI.treeOpen&&$('modal').classList.contains('hid')&&!(c.contains('mob')&&(c.contains('sh')||c.contains('bld')||c.contains('plc')))&&!l.querySelector('.war,.bad,.goal')},
 mostra(){if(!PLAY){this.coda=[];return}if(!this.coda.length||!this.libero())return;const L=this.coda.splice(0),m=MED.find(m=>m[0]===L[0]),e=document.createElement('div');e.className='medl';e.setAttribute('role','status');e.innerHTML=`${medH(m,1)}<span>${L.length>1?L.length+' nuove medaglie':'Medaglia <b>'+m[1]+'</b>'}</span>`;e.onclick=()=>{e.remove();UI.medaglie()};$('log').append(e);setTimeout(()=>e.remove(),5000)},
 tick(){if(!PLAY||!S||S.demo||S.tut||S.over)return;const v=this.let(),L=[];for(const m of MED){if(v[m[0]]||!m[3])continue;const r=m[3]();if(Array.isArray(r)?r[0]>=r[1]:r)L.push(m[0])}if(L.length)this.dai(...L)}};
const medH=(m,on)=>`<img class="med ${on?'on':''}" src="icons/medaglie/${m[0]}.webp" width="160" height="220" alt="">`;
UI.medaglie=function(){const v=Medaglie.let(),nu=Medaglie.nuove(),g=PLAY&&S&&!S.demo&&!S.tut;this.modal(`<h2>Medaglie</h2><p>${Medaglie.n()} su ${MED.length}. Valgono per tutte le partite giocate su questo dispositivo.</p><div class="meds">${MED.map(m=>{const t=v[m[0]];let p='';if(!t&&g&&m[3]){const r=m[3]();if(Array.isArray(r))p=`<span class="bar"><i style="width:${clamp(r[0]/r[1],0,1)*100}%"></i></span><small>${Math.floor(r[0])} su ${r[1]}</small>`}return`<div class="${t?'':'no'}">${medH(m,t)}<span><b>${m[1]}${nu.includes(m[0])?'<em>Nuova</em>':''}</b><small>${m[2]}</small>${t?`<small class="dt">Ottenuta il ${new Date(t).toLocaleDateString(LANG,{day:'numeric',month:'short',year:'numeric'})}</small>`:p}</span></div>`}).join('')}</div><div class="act"><button class="pri" data-a="mclose">Chiudi</button></div>`);$('modal').classList.add('wide');Medaglie.segna([])};
UI.acts.med=()=>UI.medaglie();
function btnMed(){const e=$('tmes');if(e)e.textContent=Medaglie.n()+' su '+MED.length}
$('tmed').onclick=()=>UI.medaglie();btnMed();document.body.classList.toggle('mnew',!!Medaglie.nuove().length);setInterval(()=>{try{Medaglie.tick();Medaglie.mostra()}catch(e){console.error(e)}},2000);
{const E0=endWave;endWave=function(){const w=S.wv,ok=w&&w.kind!=='rebel'&&w.killed>=w.n&&!w.razed&&!S.tut;E0();if(ok)Medaglie.dai('intatto')};
 const M0=UI.menu;UI.menu=function(){M0.call(this);const b=$('modal').querySelector('[data-a="gui"]');if(b){const t=document.createElement('button');t.dataset.a='med';t.className='medb';t.innerHTML=mico('flag')+'<b>Medaglie</b>';b.after(t)}}}
