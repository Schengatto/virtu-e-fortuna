// Agi del borgo e nuove filiere: seta, cuoio, maiolica e salumi. Merci, modelli, artigiani e consumi.
const agiDi=l=>{let n=0;for(const r in AGI)if(l>=AGI[r].l)n+=S.agi?.[r]||0;return n};
function agiTick(){const A=S.agi||(S.agi={});for(const r in AGI){let p=0;S.pop.forEach((n,l)=>{if(l>=AGI[r].l)p+=n});const q=p*AGI[r].u/6000;let g=0;if(q>0){const t=Math.min(S.st[r]||0,q);if(t>0){S.st[r]-=t;S.use[r]=t*60}g=t/q}A[r]=lerp(A[r]||0,g,.12);if(A[r]<.005)A[r]=0}}
const agiTi=t=>`<h3>${t}</h3>`;
const agiBox=b=>{const L=Object.keys(AGI).filter(r=>b.l>=AGI[r].l);return L.length?agiTi("Comforts")+`<small>They are not needed to evolve the house. Where they arrive, people are happier and pay up to ${Math.round(AGI_T*100*L.length)}% more taxes.</small>`+L.map(r=>{const v=S.agi?.[r]||0;return`<div class="need">${ic(r)}<span>${RES[r].n}${pc(v,'g')}</span><b>${Math.round(v*100)}%</b></div>`}).join('')+agiTi("Nearby services"):''};
{const T0=UI.cards;UI.cards=function(){T0.call(this);let g=null,v=0;const fine=()=>g&&g.classList.toggle('hid',!v);for(const c of $('cards').children){if(c.classList.contains('cgl')){fine();g=c;v=0}else if(c.dataset.t&&!c.classList.contains('hid'))v=1}fine()}}

// ---- merci
const scarpa=(g,x,z,c,r=0)=>{g.push(x,0,z,r);g.box(0,0,.06,.17,.05,.46,'#3a2418');g.box(0,.05,.16,.16,.1,.26,c,9);g.ball(0,.1,.25,.08,.06,.09,c,9);g.cyl(0,.05,-.06,.1,.09,.36,9,c,9);g.cyl(0,.38,-.06,.115,.115,.06,9,'#e3c48c',9);g.box(0,.2,.05,.1,.02,.06,P.gd);g.pop()};
const piatto=(g,y,r,c)=>{g.cyl(0,y,0,r*.6,r,.05,16,'#f6f1e2',9);g.cyl(0,y+.05,0,r*.8,r*.8,.008,16,c,9);g.cyl(0,y+.056,0,r*.55,r*.55,.008,16,'#f6f1e2',9);g.cyl(0,y+.062,0,r*.28,r*.28,.008,12,'#e0a030',9)};
const boccale=(g,x,z,s=1)=>{g.push(x,0,z);g.cyl(0,0,0,.09*s,.15*s,.16*s,12,'#f6f1e2',9);g.cyl(0,.16*s,0,.152*s,.152*s,.07*s,12,'#2f62b0',9);g.cyl(0,.23*s,0,.15*s,.08*s,.14*s,12,'#f6f1e2',9);g.cyl(0,.37*s,0,.08*s,.11*s,.08*s,12,'#e0a030',9);for(let i=0;i<5;i++){const a=-1.2+i*.6,b=a+.6;g.seg([(.13+Math.cos(a)*.09)*s,(.24+Math.sin(a)*.12)*s,0],[(.13+Math.cos(b)*.09)*s,(.24+Math.sin(b)*.12)*s,0],.018*s,.018*s,'#2f62b0',9,5)}g.pop()};
const prosciutto=(g,x,y,z,s=1)=>{g.push(x,y,z);g.ell(0,-.42*s,0,.09*s,.08*s,.16*s,.13*s,.14*s,10,'#9c4a36',9);g.ell(0,-.28*s,0,.16*s,.13*s,.06*s,.055*s,.2*s,10,'#b8624a',9);g.cyl(0,-.09*s,0,.03*s,.03*s,.09*s,7,'#efe2c6',9);g.pop()};
Object.assign(RM,{
 shoes:g=>{scarpa(g,-.17,0,'#8a4a2a',.25);scarpa(g,.18,.06,'#a35a30',-.15)},
 leather:g=>{[['#8a4a26',0],['#a8602f',.13],['#7a3f22',.26]].forEach(([c,y],i)=>{g.push(0,y,0,i*.2-.2);g.box(0,0,0,.72,.1,.5,c,9);g.box(.0,.1,0,.6,.012,.4,'#c98a52',9);g.pop()});g.push(0,.4,0,.5,1,Math.PI/2);g.cyl(0,-.3,0,.11,.11,.6,12,'#b26a38',9);g.cyl(0,-.04,0,.118,.118,.07,12,'#e8d5a8',9);g.pop()},
 cocoons:g=>{g.cyl(0,0,0,.34,.42,.16,14,'#b98d55',4);g.cyl(0,.15,0,.4,.4,.02,14,'#6f8f3a',9);for(let i=0;i<16;i++){const a=i*2.4,r=.33*Math.sqrt(i/16);g.push(Math.cos(a)*r,.2+(i<6?.09:0),Math.sin(a)*r,a);g.ball(0,0,0,.075,.06,.11,i%3?'#fbf3d8':'#f3dc9a',9);g.pop()}},
 silk:g=>{[['#c2264a',0],['#e6b23c',.2],['#2f8a8a',.4]].forEach(([c,y],i)=>{g.push((i-1)*.04,y+.1,0,0,1,Math.PI/2);g.cyl(0,-.36,0,.11,.11,.72,14,c,9);g.cyl(0,-.39,0,.035,.035,.78,8,P.wd2);g.pop()});g.quad([.1,.1,.12],[.36,.02,.36],[.05,.02,.46],[-.2,.1,.12],'#d93a5e',9);g.quad([-.2,.1,.12],[.05,.02,.46],[.36,.02,.36],[.1,.1,.12],'#d93a5e',9)},
 maiolica:g=>{g.push(-.12,.0,-.1);g.push(0,.34,0,0,1,1.25);piatto(g,0,.36,'#2f62b0');g.pop();g.pop();boccale(g,.2,.16,1.15)},
 ham:g=>{g.box(0,.0,0,.8,.06,.46,'#c1935a',3);g.push(-.05,.18,0,.3,1,Math.PI/2);g.ell(0,-.3,0,.12,.1,.19,.16,.2,12,'#a14c36',9);g.ell(0,-.1,0,.19,.16,.07,.06,.26,12,'#b8624a',9);g.cyl(0,.16,0,.03,.035,.12,7,'#f1e6cc',9);g.pop();for(const z of[.13,-.15]){g.push(.22,.1,z,.2,1,Math.PI/2);g.cyl(0,-.16,0,.055,.055,.32,9,'#8f2f2a',9);g.pop()}}});
for(const[r,k]of[['silk',.84],['maiolica',.8],['shoes',.88]]){const f=RM[r];RM[r]=g=>{g.push(0,0,0,0,k);f(g);g.pop()}}
LOADC.cocoons='#fbf3d8';
UM.c_cocoons=g=>{man(g,{c:'#6f8a4a',arm:'#eadfc6',h:'straw'});g.ell(0,.2,-.12,.085,.06,.1,.068,.17,9,'#a8793f');for(let i=0;i<7;i++)g.ball(Math.cos(i)*.055,.385,-.12+Math.sin(i)*.04,.03,.025,.03,'#fbf3d8',9,7,4)};
WS.gelseto={u:'w_hoe',h:[-.8,-.3],s:[[.3,.6,1.6,1.1]]};

// ---- artigiani
for(const[k,o]of Object.entries({
 norcineria:{c:'#b5653f',arm:'#d9a179',apron:'#efe6d0',hat:zucch('#efe6d0'),w:'tl',tool:T_.tenaglia,big:1.06,beard:'#3a2418'},
 gelseto:D_({c:'#6f8a4a',arm:'#efe6d0',h:'straw',w:'tl',tool:T_.falce,extra:sopra('#e6d8a8')}),
 setificio:D_({c:'#a32a4a',arm:'#f4ecd8',hat:cuffia('#f4ecd8'),extra:sopra('#e6b23c'),w:'tl',tool:T_.forbici}),
 conceria:{c:'#6b4526',arm:'#c98a62',apron:'#8a4a26',hat:zucch('#4a3426'),w:'tl',tool:T_.verga},
 calzolaio:{c:'#4f6b5a',arm:'#efe6d0',apron:'#7a3f22',w:'tl',tool:T_.mart,beard:'#8a7a6a',hair:'#8a7a6a'},
 vasaio:{c:'#2f62b0',arm:'#efe6d0',apron:'#e6d8c0',hat:zucch('#c07a4d'),w:'tl',tool:T_.pennello}}))UM['m_'+k]=g=>man(g,o);

// ---- edifici
const bott=(g,x,z,w,d,h,l,c,o={})=>{g.push(x,0,z);if(l)piano(g,w,d,h,l,{c,...o});else houseG(g,{w,d,h,...STY[0]});g.pop()};
const gelso=(g,x,z,s,l)=>{g.cyl(x,-.1,z,.045*s,.07*s,.42*s+.1,6,'#6b4a2e',3);for(let i=0;i<4;i++){const a=i*1.57+x*3;g.seg([x,.34*s,z],[x+Math.cos(a)*.16*s,.56*s,z+Math.sin(a)*.16*s],.025*s,.018*s,'#6b4a2e',3,4)}for(let i=0;i<6;i++){const a=i*1.05+z*5;g.blob(x+Math.cos(a)*.15*s,.58*s+(i%2)*.08*s,z+Math.sin(a)*.15*s,.17*s,.13*s,.17*s,i%2?'#7fae3e':'#699a35',8)}g.blob(x,.74*s,z,.17*s,.12*s,.17*s,'#8cbc48',8);if(l)for(let i=0;i<5;i++)g.blob(x+Math.cos(i*2.3)*.24*s,.5*s+(i%3)*.07*s,z+Math.sin(i*2.3)*.24*s,.025,.03,.025,'#5a2447',9)};
Object.assign(MODEL,{
 gelseto(g,l){ring(g,3,3);g.box(.25,-.2,.35,2.3,.22,1.95,'#7f9f4a',11);bott(g,-.8,-.9,1.1,.8,.55+l*.18,l,'#e2c79a',{fl:l>1?2:1});
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=-.85+i*.62,z=-.05+j*.55;if(i<1&&j<1)continue;gelso(g,x,z,.92+hsh(i,j)*.16,l)}
  g.push(.65,0,-.95);for(const x of[-.42,.42])for(const z of[-.16,.16])g.box(x,0,z,.05,.62,.05,P.tm,3);for(let k=0;k<3;k++){g.box(0,.12+k*.18,0,.9,.025,.38,'#c9a468',4);for(let i=0;i<8;i++)g.ball(-.36+i*.1,.16+k*.18,(i%3-1)*.1,.032,.026,.04,i%3?'#fbf3d8':'#f3dc9a',9,7,4)}l?coppi(g,0,.62,0,.98,.2,.46,P.red):paglia(g,.96,.44,.62,.24,'x',PAG,.06);g.pop();
  if(l>1){g.cyl(1.2,0,1.2,.13,.15,.2,10,'#b98d55',4);g.cyl(1.2,.2,1.2,.13,.13,.02,10,'#699a35',9)}},
 setificio(g,l){if(l)pal(g,{x:-.15,z:-.2,w:2.3,d:1.15,fl:l>1?3:2,fh:.5,wall:l>1?'#efdcc6':'#e2b896',bi:l>1,rf:P.red,rh:.28});else{bott(g,-.15,-.2,2.2,1.1,.85,0)}
  ruota(g,1.13,.44,-.2,.44+l*.03,Math.PI/2,.18);
  // stoffe tese ad asciugare davanti alla bottega
  for(const x of[-1.25,-.42,.42])g.box(x,0,.74,.045,.72,.045,P.wd2,3);g.box(-.42,.7,.74,1.74,.035,.035,P.wd2,3);['#c2264a','#e6b23c','#2f8a8a','#6f3488'].forEach((c,i)=>{const x=-1.06+i*.4;g.quad([x,.12,.8],[x+.3,.12,.8],[x+.3,.72,.75],[x,.72,.75],c,9);g.quad([x,.72,.75],[x+.3,.72,.75],[x+.3,.12,.8],[x,.12,.8],c,9);g.quad([x,.12,.8],[x+.3,.12,.8],[x+.3,.17,.797],[x,.17,.797],P.gd,9)});
  g.push(.85,0,.7);g.cyl(0,0,0,.05,.05,.16,8,P.wd2,3);for(let i=0;i<8;i++){const a=i*.785;g.seg([0,.17,0],[Math.cos(a)*.2,.17,Math.sin(a)*.2],.012,.012,P.wd2,3,4);g.cyl(Math.cos(a)*.2,.08,Math.sin(a)*.2,.03,.03,.2,7,i%2?'#fbf3d8':'#e6b23c',9)}g.pop();if(l)camino(g,-.95,1.05,-.5,.5+l*.35)},
 conceria(g,l){g.box(0,-.2,.35,2.7,.23,1.15,'#b9a98c',1);bott(g,-.55,-.42,1.5,.85,.62+l*.2,l,'#c99a6a',{fl:l>1?2:1});
  // vasche con i bagni di concia
  [['#6a3d1f',-.95],['#8f5a2a',-.35],['#a5764a',.25]].slice(0,2+(l>0)).forEach(([c,x],i)=>{g.cyl(x,0,.5,.26,.27,.2,14,l?P.st2:P.wd,l?1:3);g.cyl(x,.17,.5,.225,.225,.02,14,c,7);if(i===1){g.push(x,.19,.5,.4);g.box(0,0,0,.26,.02,.18,'#d6a872',9);g.pop()}});
  // pelli sui telai
  for(let i=0;i<3;i++){g.push(.55+i*.3,0,-.5+i*.05,-.35);for(const s of[-1,1])g.box(s*.2,0,0,.03,.66,.03,P.tm,3);for(const y of[.06,.62])g.box(0,y,0,.46,.03,.03,P.tm,3);const c=['#b47a48','#d6a872','#9a5f34'][i];g.box(0,.15,0,.27,.4,.015,c,9);for(const s of[-1,1])for(const y of[.16,.47])g.box(s*.15,y,0,.09,.07,.015,c,9);g.pop()}
  for(let i=0;i<5;i++)g.box(.95,.02+i*.045,.5,.4,.04,.3,i%2?'#a8602f':'#8a4a26',9);if(l)camino(g,-1.0,.55,-.6,.6+l*.2)},
 calzolaio(g,l){bott(g,0,-.18,1.4,1.1,.8+l*.12,l,['','#c9d0b0','#e6e2cc'][l],{fl:l+1>2?2:l||1});tenda(g,-.22,.62,.38,.74,.34,'#7a3f22','#e8d5a8');
  g.box(-.22,0,.62,.7,.26,.24,P.wd,3);for(let i=0;i<3;i++){g.push(-.44+i*.22,.26,.62);g.box(0,0,.02,.07,.02,.17,'#3a2418');g.box(0,.02,.05,.065,.045,.1,['#8a4a2a','#a32a2a','#4a3426'][i],9);g.cyl(0,.02,-.025,.036,.034,.12,7,['#8a4a2a','#a32a2a','#4a3426'][i],9);g.pop()}
  g.cyl(.55,0,.62,.1,.11,.18,9,P.wd2,3);g.box(.55,.18,.62,.16,.05,.16,P.wd,3);insegna(g,.52,.46,.37,()=>{g.box(0,0,0,.05,.03,.2,'#3a2418');g.box(0,.03,.04,.05,.05,.12,P.gd);g.box(0,.03,-.05,.05,.16,.08,P.gd)})},
 vasaio(g,l){bott(g,-.25,-.25,1.15,1.05,.78+l*.12,l,['','#dcb58a','#ecd9b4'][l],{fl:l>1?2:1});
  // forno a cupola
  g.push(.62,0,-.35);g.cyl(0,-.1,0,.31,.33,.3,12,'#b5654a',1);g.cyl(0,.2,0,.31,.16,.32,12,'#c0755a',1);g.cyl(0,.52,0,.11,.09,.34,9,'#9c5038',1);g.box(0,.0,.29,.2,.18,.06,'#2a1c14');g.box(0,.0,.3,.13,.1,.06,'#ff9a3a',10);fumo(g,0,.95,0);g.pop();
  g.box(-.3,0,.62,.95,.05,.32,P.wd,3);g.box(-.3,.24,.52,.95,.03,.18,P.wd,3);for(const x of[-.76,.16])g.box(x,0,.52,.04,.5,.2,P.wd2,3);for(let i=0;i<4;i++)boccale(g,-.66+i*.24,.66,.72);for(let i=0;i<4;i++){g.push(-.64+i*.23,.37,.54,0,1,1.25);piatto(g,-.02,.1,i%2?'#2f62b0':'#3f8a5a');g.pop()}
  g.push(.55,0,.55);g.cyl(0,0,0,.05,.05,.22,8,P.wd2,3);g.cyl(0,.22,0,.15,.15,.03,12,P.wd,3);g.cyl(0,.25,0,.07,.1,.13,10,'#c07a4d',9);g.pop();for(let i=0;i<3;i++)g.blob(.8,.05,.2+i*.13,.09,.09,.08,'#c07a4d',5)},
 norcineria(g,l){ring(g,3,3);g.box(.35,-.2,.4,2,.225,1.9,'#8a6a44',11);bott(g,-.7,-.8,1.3,1.0,.68+l*.16,l,'#d8a688',{fl:l>1?2:1});
  // porcile basso e trogolo
  g.push(.75,0,-.95);g.box(0,0,0,.95,.36,.5,l?'#b9a27e':LEG[1],l?1:3);l?g.gable(0,.36,0,.95,.26,.5,P.red2,2,'#b9a27e',1,'x',.1):paglia(g,.95,.5,.36,.28,'x');for(const x of[-.24,.24])g.box(x,0,.26,.2,.24,.03,P.dk);g.pop();g.box(.95,0,.0,.6,.1,.18,P.wd2,3);g.box(.95,.08,0,.5,.03,.1,'#d9b65a',4);
  [[.2,.25,.8],[.95,.45,2.2],[.45,.95,4.1],[1.05,1.05,5.4],[-.15,.7,3],[.7,.15,1.6]].slice(0,3+l).forEach(([x,z,r])=>{g.push(x,0,z,r);for(const a of[-1,1])for(const b of[-1,1])g.box(a*.055,0,b*.12,.04,.1,.04,'#b9785f',9);g.push(0,.17,0,0,1,Math.PI/2);g.ell(0,-.2,0,.075,.075,.125,.11,.13,10,'#d99a85',9);g.ell(0,-.07,0,.125,.11,.12,.105,.14,10,'#8a4a3e',9);g.ell(0,.07,0,.12,.105,.07,.07,.14,10,'#d99a85',9);g.cyl(0,.21,0,.04,.035,.06,8,'#e8b3a0',9);g.pop();for(const s of[-1,1])g.box(s*.055,.24,.16,.05,.05,.02,'#c98570',9);g.seg([0,.2,-.2],[.03,.25,-.25],.01,.008,'#c98570',9,4);g.pop()});
  // salumi appesi a stagionare
  g.push(-1.0,0,.35);for(const x of[-.28,.42])g.box(x,0,0,.045,.78,.045,P.tm,3);g.box(.07,.76,0,.85,.04,.04,P.tm,3);for(let i=0;i<4;i++)i%2?(g.cyl(-.14+i*.16,.36,0,.03,.03,.38,7,'#8f2f2a',9)):prosciutto(g,-.14+i*.16,.76,0,.68);g.pop();if(l)camino(g,-1.05,.6,-1.0,.6+l*.25)}});
// la scheda scelta resta sempre bene in vista
{const vista=()=>{const e=$('tabs'),b=e.querySelector('button.on');if(b&&e.scrollWidth>e.clientWidth)e.scrollLeft=b.offsetLeft-e.offsetLeft-(e.clientWidth-b.offsetWidth)/2};const t0=UI.tabs;let ult=null;UI.tabs=function(){t0.call(this);if(ult!==this.tab){ult=this.tab;vista()}}}
