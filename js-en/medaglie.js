'use strict';
// MEDAGLIE: obiettivi che valgono per tutte le partite, conservati nel browser. Le immagini stanno in icons/medaglie, una per ogni nome
const viz=()=>(S.cit||[]).filter(q=>q.vas).length;
const MED=[
 ['allievo',"Apprentice","Complete the tutorial."],
 ["port","Land ahoy","Found your first port.",()=>S.founded],
 ['castello',"The first stone","Build the castle.",()=>HL()>=1],
 ['borgo',"A real town","Reach 50 inhabitants.",()=>[POP(),50]],
 ['citta',"Citizens","Reach 200 inhabitants.",()=>[POP(),200]],
 ['metropoli',"The great city","Reach 500 inhabitants.",()=>[POP(),500]],
 ['signore',"Lord of the castle","Bring the castle to level 3.",()=>[HL(),3]],
 ['principe',"The prince","Bring the castle to level 5.",()=>[HL(),5]],
 ['banchiere',"The banker","Save up 10,000 coins.",()=>[S.gold,1e4]],
 ['armatore',"The shipowner","Own four ships.",()=>[S.fl.length,4]],
 ['feudo',"Beyond the sea","Found a second fief.",()=>S.b.some(b=>b.t==='outpost'&&b.grow>=1)],
 ['studioso',"The scholar","Discover 10 fields of knowledge.",()=>[Object.keys(S.tech).length,10]],
 ['umanista',"The humanist","Discover 45 fields of knowledge.",()=>[Object.keys(S.tech).length,45]],
 ['mecenate',"The patron","Welcome three talents to your court.",()=>[S.court.length,3]],
 ['battesimo',"Baptism of fire","Repel your first attack.",()=>S.won>=1],
 ['baluardo',"The bulwark","Repel 15 attacks in the same game.",()=>[S.won,15]],
 ['intatto',"Not a scratch","Kill every attacker without losing a building."],
 ['condottiero',"The condottiero","Command 50 soldiers.",()=>[S.u.filter(u=>!u.dead&&!u.ally).length,50]],
 ['alleato',"Word of honour","Form an alliance with a kingdom or a city.",()=>S.pact.some(p=>p===2)||(S.cit||[]).some(q=>q.p===2)],
 ['vassallo',"The first vassal","Make a city your vassal.",()=>viz()>=1],
 ['egemone',"Holding the balance","Make five cities your vassals.",()=>[viz(),5]],
 ['meraviglia',"The wonder","Build a colossus, a temple, an amphitheatre or your city’s own wonder.",()=>S.b.some(b=>['colosso','tempio','anfiteatro',...GLO_M].includes(b.t)&&b.grow>=1)],
 ['splendore',"Splendour of Italy","Reach 1050 prestige points.",()=>[S.founded?prestige(-1):0,1050]],
 ['corona',"The crown","Win the game and claim the crown.",()=>S.crown]];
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
 mostra(){if(!PLAY){this.coda=[];return}if(!this.coda.length||!this.libero())return;const L=this.coda.splice(0),m=MED.find(m=>m[0]===L[0]),e=document.createElement('div');e.className='medl';e.setAttribute('role','status');e.innerHTML=`${medH(m,1)}<span>${L.length>1?L.length+" new medals":"Medal <b>"+m[1]+'</b>'}</span>`;e.onclick=()=>{e.remove();UI.medaglie()};$('log').append(e);setTimeout(()=>e.remove(),5000)},
 tick(){if(!PLAY||!S||S.demo||S.tut||S.over)return;const v=this.let(),L=[];for(const m of MED){if(v[m[0]]||!m[3])continue;const r=m[3]();if(Array.isArray(r)?r[0]>=r[1]:r)L.push(m[0])}if(L.length)this.dai(...L)}};
const medH=(m,on)=>`<img class="med ${on?'on':''}" src="icons/medaglie/${m[0]}.webp" width="160" height="220" alt="">`;
UI.medaglie=function(){const v=Medaglie.let(),nu=Medaglie.nuove(),g=PLAY&&S&&!S.demo&&!S.tut;this.modal(`<h2>Medals</h2><p>${Medaglie.n()} of ${MED.length}. They count across all games played on this device.</p><div class="meds">${MED.map(m=>{const t=v[m[0]];let p='';if(!t&&g&&m[3]){const r=m[3]();if(Array.isArray(r))p=`<span class="bar"><i style="width:${clamp(r[0]/r[1],0,1)*100}%"></i></span><small>${Math.floor(r[0])} of ${r[1]}</small>`}return`<div class="${t?'':'no'}">${medH(m,t)}<span><b>${m[1]}${nu.includes(m[0])?"<em>New</em>":''}</b><small>${m[2]}</small>${t?`<small class="dt">Earned on ${new Date(t).toLocaleDateString(LANG,{day:'numeric',month:'short',year:'numeric'})}</small>`:p}</span></div>`}).join('')}</div><div class="act"><button class="pri" data-a="mclose">Close</button></div>`);$('modal').classList.add('wide');Medaglie.segna([])};
UI.acts.med=()=>UI.medaglie();
function btnMed(){const e=$('tmes');if(e)e.textContent=Medaglie.n()+" of "+MED.length}
$('tmed').onclick=()=>UI.medaglie();btnMed();document.body.classList.toggle('mnew',!!Medaglie.nuove().length);setInterval(()=>{try{Medaglie.tick();Medaglie.mostra()}catch(e){console.error(e)}},2000);
{const E0=endWave;endWave=function(){const w=S.wv,ok=w&&w.kind!=='rebel'&&w.killed>=w.n&&!w.razed&&!S.tut;E0();if(ok)Medaglie.dai('intatto')};
 const M0=UI.menu;UI.menu=function(){M0.call(this);const b=$('modal').querySelector('[data-a="gui"]');if(b){const t=document.createElement('button');t.dataset.a='med';t.className='medb';t.innerHTML=mico('flag')+"<b>Medals</b>";b.after(t)}}}
