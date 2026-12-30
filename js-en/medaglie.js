'use strict';
// MEDAGLIE: obiettivi che valgono per tutte le partite, conservati nel browser. l = metallo: 0 bronzo, 1 argento, 2 oro
const viz=()=>(S.cit||[]).filter(q=>q.vas).length;
const MED=[
 ['allievo',"Apprentice","Complete the tutorial.",0,()=>uico('spear')],
 ["port","Land ahoy","Found your first port.",0,()=>bico('port'),()=>S.founded],
 ['castello',"The first stone","Build the castle.",0,()=>bico('castle'),()=>HL()>=1],
 ['borgo',"A real town","Reach 50 inhabitants.",0,()=>bico('house',0),()=>[POP(),50]],
 ['citta',"Citizens","Reach 200 inhabitants.",1,()=>bico('house',2),()=>[POP(),200]],
 ['metropoli',"The great city","Reach 500 inhabitants.",2,()=>bico('house',3),()=>[POP(),500]],
 ['signore',"Lord of the castle","Bring the castle to level 3.",1,()=>bico('castle',2),()=>[HL(),3]],
 ['principe',"The prince","Bring the castle to level 5.",2,()=>bico('castle',4),()=>[HL(),5]],
 ['banchiere',"The banker","Save up 10,000 coins.",1,()=>bico('bank'),()=>[S.gold,1e4]],
 ['armatore',"The shipowner","Own four ships.",1,()=>naveT('caracca'),()=>[S.fl.length,4]],
 ['feudo',"Beyond the sea","Found a second fief.",1,()=>bico('outpost'),()=>S.b.some(b=>b.t==='outpost'&&b.grow>=1)],
 ['studioso',"The scholar","Discover 10 fields of knowledge.",0,()=>bico('school'),()=>[Object.keys(S.tech).length,10]],
 ['umanista',"The humanist","Discover 45 fields of knowledge.",2,()=>bico('academy'),()=>[Object.keys(S.tech).length,45]],
 ['mecenate',"The patron","Welcome three talents to your court.",1,()=>bico('artshop'),()=>[S.court.length,3]],
 ['battesimo',"Baptism of fire","Repel your first attack.",0,()=>uico('sword'),()=>S.won>=1],
 ['baluardo',"The bulwark","Repel 15 attacks in the same game.",1,()=>bico('tower',2),()=>[S.won,15]],
 ['intatto',"Not a scratch","Kill every attacker without losing a building.",1,()=>bico('wall',1)],
 ['condottiero',"The condottiero","Command 50 soldiers.",1,()=>uico('knight'),()=>[S.u.filter(u=>!u.dead&&!u.ally).length,50]],
 ['alleato',"Word of honour","Form an alliance with a kingdom or a city.",0,()=>bico('hall',1),()=>S.pact.some(p=>p===2)||(S.cit||[]).some(q=>q.p===2)],
 ['vassallo',"The first vassal","Make a city your vassal.",1,()=>uico('cata'),()=>viz()>=1],
 ['egemone',"Holding the balance","Make five cities your vassals.",2,()=>bico('castle',3),()=>[viz(),5]],
 ['meraviglia',"The wonder","Build a colossus, a temple or an amphitheatre.",1,()=>bico('colosso'),()=>S.b.some(b=>['colosso','tempio','anfiteatro'].includes(b.t)&&b.grow>=1)],
 ['splendore',"Splendour of Italy","Reach 1050 prestige points.",2,()=>bico('monumento'),()=>[S.founded?prestige(-1):0,1050]],
 ['corona',"The crown","Win the game and claim the crown.",2,()=>bico('hall',3),()=>S.crown]];
const Medaglie=window.Medaglie={v:null,
 let(){if(!this.v){try{const o=JSON.parse(localStorage.getItem('bc_med'));this.v=o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){this.v={}}}return this.v},
 n(){const v=this.let();return MED.filter(m=>v[m[0]]).length},
 dai(...K){const v=this.let(),L=K.filter(k=>!v[k]&&MED.some(m=>m[0]===k));if(!L.length)return;for(const k of L)v[k]=Date.now();try{localStorage.setItem('bc_med',JSON.stringify(v))}catch(e){}this.avviso(L);btnMed()},
 // più medaglie insieme, per esempio aprendo una vecchia partita, danno un solo avviso
 avviso(L){let e=$('medt');if(!e){e=document.createElement('button');e.id='medt';e.className='pan';e.setAttribute('aria-live','polite');e.onclick=()=>{e.classList.remove('on');UI.medaglie()};document.body.append(e)}const m=MED.find(m=>m[0]===L[0]);e.innerHTML=`${medH(m,1)}<span><small>${L.length>1?"New medals":"New medal"}</small><b>${L.length>1?L.length+" goals reached":m[1]}</b></span>`;e.classList.add('on');sfx('goal');clearTimeout(this.t);this.t=setTimeout(()=>e.classList.remove('on'),6500)},
 tick(){if(!PLAY||!S||S.demo||S.tut||S.over)return;const v=this.let(),L=[];for(const m of MED){if(v[m[0]]||!m[5])continue;const r=m[5]();if(Array.isArray(r)?r[0]>=r[1]:r)L.push(m[0])}if(L.length)this.dai(...L)}};
const MEDC=[['#f0b586','#b06a35','#5e3214'],['#ffffff','#b4bcc4','#5d6670'],['#ffeaa0','#dba62e','#7a4f0e']];
function medH(m,on){const c=on?MEDC[m[3]]:['#8d8271','#6b6153','#3f382e'];return`<span class="med ${on?'on':''}" style="--a:${c[0]};--b:${c[1]};--c:${c[2]}"><i></i><img src="${m[4]()}" alt=""></span>`}
UI.medaglie=function(){const v=Medaglie.let(),g=PLAY&&S&&!S.demo&&!S.tut;this.modal(`<h2>Medals</h2><p>${Medaglie.n()} of ${MED.length}. They count across all games played on this device.</p><div class="meds">${MED.map(m=>{const t=v[m[0]];let p='';if(!t&&g&&m[5]){const r=m[5]();if(Array.isArray(r))p=`<span class="bar"><i style="width:${clamp(r[0]/r[1],0,1)*100}%"></i></span><small>${Math.floor(r[0])} of ${r[1]}</small>`}return`<div class="${t?'':'no'}">${medH(m,t)}<span><b>${m[1]}</b><small>${m[2]}</small>${t?`<small class="dt">Earned on ${new Date(t).toLocaleDateString(LANG,{day:'numeric',month:'long',year:'numeric'})}</small>`:p}</span></div>`}).join('')}</div><div class="act"><button class="pri" data-a="mclose">Close</button></div>`);$('modal').classList.add('wide')};
UI.acts.med=()=>UI.medaglie();
function btnMed(){const e=$('tmes');if(e)e.textContent=Medaglie.n()+" of "+MED.length}
$('tmed').onclick=()=>UI.medaglie();btnMed();setInterval(()=>{try{Medaglie.tick()}catch(e){console.error(e)}},2000);
{const E0=endWave;endWave=function(){const w=S.wv,ok=w&&w.kind!=='rebel'&&w.killed>=w.n&&!w.razed&&!S.tut;E0();if(ok)Medaglie.dai('intatto')};
 const M0=UI.menu;UI.menu=function(){M0.call(this);const b=$('modal').querySelector('[data-a="gui"]');if(b){const t=document.createElement('button');t.dataset.a='med';t.innerHTML=mico('flag')+"<b>Medals</b>";b.after(t)}}}
