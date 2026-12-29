// Gente e bestie: ogni mestiere ha la sua figura, ogni ceto la sua famiglia, ogni animale la sua sagoma.
function bestia(g,k,x,z,r=0,c,c2,s=1){g.sm=1;g.push(x,0,z,r,s);const M=9,eye=(y,zz,w)=>{for(const q of[-1,1])g.ball(q*w,y,zz,Math.min(.0058,w*.24),Math.min(.0075,w*.3),.0045,'#140d09',M,5,3)};
  const legs=(h,w,l,r0,r1,cc,hf='#2f241b')=>{for(const a of[-1,1])for(const b of[-1,1]){g.limb=a*b;g.seg([a*w,h,b*l],[a*w,h*.5,b*l+.004],r0,r1*1.15,cc,M,6);g.seg([a*w,h*.5,b*l+.004],[a*w,.022,b*l],r1*1.1,r1,cc,M,6);g.cyl(a*w,0,b*l,r1*1.35,r1*1.2,.026,6,hf,M)}g.limb=0};
  if(k==='cavallo'){g.pop();horseG(g,x,z,r,c||'#7a4a2b',s*.8);return}
  if(k==='mucca'){c=c||'#f0e8dc';c2=c2||'#7a4a30';legs(.15,.052,.1,.03,.017,c);g.ball(0,.21,-.055,.078,.08,.1,c,M,9,6);g.ball(0,.215,.06,.074,.078,.095,c,M,9,6);g.push(0,.21,-.09,0,1,Math.PI/2);g.ell(0,0,0,.076,.078,.073,.077,.17,9,c);g.pop();g.ball(.05,.235,-.03,.036,.045,.055,c2,M,7,5);g.ball(-.052,.21,.05,.032,.045,.045,c2,M,7,5);g.ball(.02,.265,-.1,.045,.03,.05,c2,M,7,4);
    g.seg([0,.225,.12],[0,.265,.19],.048,.036,c,M,7);g.ball(0,.275,.215,.037,.038,.05,c2,M,8,5);g.ball(0,.255,.262,.027,.023,.022,'#e0b4a0',M,7,4);eye(.29,.235,.032);for(const q of[-1,1]){g.seg([q*.026,.302,.198],[q*.062,.318,.2],.01,.007,'#e9dfc6',M,5);g.seg([q*.062,.318,.2],[q*.066,.35,.208],.007,.001,'#e9dfc6',M,5);g.ball(q*.052,.282,.192,.022,.01,.012,c2,M,5,3)}g.ball(0,.135,-.075,.035,.025,.035,'#e8b8a8',M,7,4);g.seg([0,.26,-.15],[0,.1,-.165],.008,.006,c,M,4);g.ball(0,.09,-.165,.014,.022,.014,c2,M,5,3)}
  else if(k==='pecora'){legs(.1,.036,.062,.018,.012,'#3d342c');const w='#f4efe2',w2='#e6dfcc';g.ball(0,.155,0,.075,.066,.105,w,M,9,6);for(let i=0;i<14;i++){const a=i*2.4,h=.115+.09*((i*37%10)/10),q=Math.sqrt(Math.max(.1,1-((h-.155)/.075)**2));g.ball(Math.cos(a)*.066*q,h,Math.sin(a)*.098*q,.031,.028,.031,i%3?w:w2,M,6,4)}g.ball(0,.185,.115,.027,.032,.036,'#3d342c',M,7,5);g.ball(0,.17,.143,.017,.016,.016,'#54483e',M,6,4);g.ball(0,.214,.098,.028,.018,.024,w,M,6,4);for(const q of[-1,1])g.ball(q*.036,.188,.105,.017,.008,.01,'#3d342c',M,5,3);eye(.196,.138,.018);g.ball(0,.16,-.108,.018,.022,.014,w,M,5,3)}
  else if(k==='capra'){c=c||'#d9cdb4';c2=c2||'#6b4a30';legs(.13,.034,.07,.018,.011,c2);g.ball(0,.175,-.03,.05,.054,.075,c,M,8,5);g.ball(0,.18,.045,.047,.052,.07,c,M,8,5);g.seg([0,.2,.09],[0,.26,.125],.03,.022,c,M,6);g.ball(0,.275,.145,.024,.027,.032,c,M,7,4);g.ball(0,.262,.174,.014,.014,.014,c2,M,6,4);g.seg([0,.248,.165],[0,.215,.165],.008,.002,'#efe8d8',M,4);for(const q of[-1,1]){g.seg([q*.012,.3,.138],[q*.018,.335,.115],.008,.006,'#8c7a62',M,5);g.seg([q*.018,.335,.115],[q*.024,.34,.082],.006,.001,'#8c7a62',M,5);g.ball(q*.033,.275,.135,.018,.007,.009,c2,M,5,3)}eye(.284,.163,.019);g.seg([0,.21,-.1],[0,.235,-.118],.01,.005,c2,M,4)}
  else if(k==='asino'){c=c||'#9b7b58';c2=c2||'#6f543a';legs(.17,.045,.095,.024,.015,c);g.ball(0,.225,-.05,.064,.068,.09,c,M,9,5);g.ball(0,.225,.055,.06,.066,.085,c,M,9,5);g.ball(0,.185,0,.05,.045,.12,'#d9cdb8',M,8,4);g.seg([0,.25,.11],[0,.345,.175],.04,.028,c,M,7);g.ball(0,.355,.195,.031,.034,.04,c,M,7,5);g.seg([0,.35,.2],[0,.305,.262],.027,.02,c,M,6);g.ball(0,.3,.266,.021,.019,.018,'#e6dcc8',M,6,4);eye(.366,.215,.027);for(const q of[-1,1])g.seg([q*.016,.38,.18],[q*.034,.455,.165],.014,.004,c2,M,5);for(let i=0;i<4;i++)g.box(0,.285+i*.026,.105+i*.018,.014,.034,.026,c2,M);g.seg([0,.25,-.135],[0,.13,-.16],.008,.007,c,M,4);g.ball(0,.115,-.16,.013,.026,.013,c2,M,5,3)}
  else if(k==='maiale'){c=c||'#e0a694';legs(.07,.034,.06,.02,.013,c,'#6b4a40');g.ball(0,.12,-.02,.062,.06,.095,c,M,9,6);g.ball(0,.125,.06,.054,.054,.06,c,M,8,5);g.ball(0,.13,.115,.036,.036,.036,c,M,8,5);g.cyl(0,0,0,0,0,.001,3,c,M,0);g.push(0,.123,.142,0,1,Math.PI/2);g.cyl(0,0,0,.019,.017,.018,8,'#c98676',M);g.pop();eye(.146,.138,.022);for(const q of[-1,1])g.ball(q*.028,.165,.11,.014,.018,.008,'#cf8f7e',M,5,3);g.seg([0,.15,-.11],[.014,.168,-.128],.006,.004,c,M,4)}
  else if(k==='cane'){c=c||'#8a5f3a';c2=c2||'#efe3cf';legs(.09,.026,.055,.015,.01,c);g.ball(0,.115,-.025,.034,.036,.06,c,M,8,5);g.ball(0,.12,.035,.036,.04,.045,c,M,8,5);g.ball(0,.1,.045,.026,.026,.034,c2,M,6,4);g.seg([0,.14,.06],[0,.175,.085],.024,.02,c,M,6);g.ball(0,.185,.098,.025,.025,.028,c,M,7,5);g.ball(0,.174,.128,.013,.012,.02,c2,M,6,4);g.ball(0,.181,.146,.006,.006,.005,'#1a120d',M,5,3);eye(.194,.118,.015);for(const q of[-1,1])g.ball(q*.025,.188,.088,.008,.02,.012,'#5a3a22',M,5,3);g.seg([0,.13,-.08],[0,.175,-.115],.01,.004,c,M,5)}
  else if(k==='gatto'){c=c||'#c98a4a';legs(.055,.018,.036,.01,.007,c,c);g.ball(0,.075,-.01,.024,.026,.045,c,M,7,5);g.ball(0,.105,.042,.02,.02,.02,c,M,7,5);for(const q of[-1,1])g.cyl(q*.012,.118,.04,.007,0,.016,4,c,M,0);eye(.109,.059,.009);g.seg([0,.085,-.05],[.01,.135,-.075],.007,.004,c,M,5)}
  else if(k==='gallina'){c=c||'#f0e6d2';g.ball(0,.065,0,.034,.033,.045,c,M,7,5);g.seg([0,.08,.026],[0,.118,.04],.018,.013,c,M,6);g.ball(0,.125,.043,.015,.015,.016,c,M,6,4);g.seg([0,.122,.055],[0,.119,.072],.005,.001,'#e0a03a',M,4);g.box(0,.134,.042,.006,.014,.022,'#c9301f',M);g.ball(0,.108,.054,.005,.008,.005,'#c9301f',M,4,3);for(const q of[-1,1]){g.ball(q*.028,.068,-.004,.01,.02,.03,c2||'#dccfb4',M,6,4);g.seg([q*.013,.038,0],[q*.013,0,.004],.004,.004,'#d99a3a',M,4)}g.seg([0,.08,-.034],[0,.122,-.06],.018,.006,c2||c,M,5)}
  g.pop()}
const cervo=g=>{const c='#a8733f',d='#96642f',w='#efe0c4';g.sm=1;for(const a of[-1,1])for(const b of[-1,1]){g.limb=a*b;g.seg([a*.04,.24,b*.1],[a*.04,.12,b*.105],.022,.012,c,9,6);g.seg([a*.04,.12,b*.105],[a*.04,.01,b*.1],.011,.009,d,9,5)}g.limb=0;g.ball(0,.275,-.06,.056,.06,.085,c,9,8,5);g.ball(0,.28,.05,.054,.06,.08,c,9,8,5);g.ball(0,.24,-.01,.04,.036,.1,w,9,7,4);g.seg([0,.31,.1],[0,.43,.16],.034,.022,c,9,7);g.ball(0,.455,.18,.026,.028,.034,c,9,7,5);g.seg([0,.45,.19],[0,.43,.235],.02,.013,c,9,6);g.ball(0,.43,.24,.012,.011,.01,'#2a1c12',9,5,3);g.ball(0,.31,-.14,.018,.026,.014,w,9,5,3);for(const s of[-1,1]){g.ball(s*.036,.468,.17,.022,.012,.01,c,9,5,3);g.ball(s*.019,.464,.202,.005,.007,.005,'#140d09',9,4,3);const A=[[.012,.478,.17],[.04,.545,.15],[.075,.6,.165],[.07,.66,.18]].map(p=>[p[0]*s,p[1],p[2]]);for(let i=0;i<3;i++)g.seg(A[i],A[i+1],.009-i*.002,.007-i*.002,'#d8c49a',9,4);g.seg(A[1],[s*.035,.585,.2],.006,.001,'#d8c49a',9,4);g.seg(A[2],[s*.11,.63,.2],.005,.001,'#d8c49a',9,4)}};
// --- attrezzi in mano e accessori
const manico=(g,X,Z,y0,y1)=>g.cyl(X,y0,Z,.009,.009,y1-y0,6,P.wd2,9),
 A_=(o)=>({w:'tl',...o}),
 cesta=(c,L)=>g=>{g.push(-.13,.17,.06);g.cyl(0,0,0,.05,.065,.06,8,c||'#a67c46',9);for(let i=0;i<5;i++)g.ball(Math.cos(i*1.26)*.032,.066,Math.sin(i*1.26)*.032,.022,.02,.022,L[i%L.length],9,6,4);g.seg([-.06,.055,0],[0,.13,0],.006,.006,c||'#8a6236',9,4);g.seg([0,.13,0],[.06,.055,0],.006,.006,c||'#8a6236',9,4);g.pop()},
 sopra=(c2,h=.17)=>g=>{g.ell(0,.055,-.004,.126,.116,.079,.066,h,10,c2);g.quad([-.036,.05,.121],[.036,.05,.121],[.028,.22,.074],[-.028,.22,.074],'#f1e6cd',9)},
 sbuffi=c=>g=>{for(const q of[-1,1]){g.ball(q*.106,.345,0,.04,.042,.04,c,9,8,5);g.ell(q*.115,.3,0,.026,.026,.028,.028,.01,8,P.gd)}},
 collana=(c=P.gd)=>g=>{for(let i=0;i<7;i++){const a=.55+i*.34;g.ball(Math.cos(a)*.052,.372-Math.sin(a)*.018,.03+Math.sin(a)*.038,.008,.008,.007,c,9,5,3)}},
 zazz=(c,b)=>g=>{g.ell(0,.505,-.004,.076,.08,.076,.08,.03,12,c);g.ball(0,.53,-.004,.06,.02,.062,b||c,9,9,4);g.seg([-.055,.52,-.03],[-.1,.39,-.05],.026,.012,b||c,9,6)},
 cuffia=c=>g=>{g.ball(0,.478,-.012,.063,.066,.06,c,9,10,6,0,.6);g.ball(0,.455,-.035,.05,.05,.035,c,9,8,4)},
 zucch=c=>g=>g.ball(0,.5,-.006,.058,.036,.06,c,9,10,4,0,.5),
 balzo=(c,b=P.gd)=>g=>{g.ball(0,.525,-.02,.08,.055,.075,c,9,10,6);for(let i=0;i<8;i++){const a=i*.785;g.seg([Math.cos(a)*.03,.572,-.02+Math.sin(a)*.03],[Math.cos(a)*.08,.523,-.02+Math.sin(a)*.074],.006,.006,b,9,4)}},
 cat=(...F0)=>g=>F0.forEach(f=>f&&f(g));
const libro=g=>{g.push(-.125,.18,.06,.2,1,.35);g.box(0,0,0,.085,.11,.03,'#8f2f2a',9);g.box(.006,.006,0,.078,.098,.024,'#f1e4c3',9);g.box(0,0,.016,.085,.11,.004,'#8f2f2a',9);g.pop()},
 borsa=(c='#7a4a2a')=>g=>{g.box(.095,.13,.02,.03,.075,.07,c,9);g.box(.112,.175,.02,.006,.03,.07,'#5a3420',9);g.seg([.09,.21,.02],[-.05,.365,.03],.007,.007,c,9,4)};
const T_={
 mart:(g,X,Z)=>{manico(g,X,Z,.15,.46);g.box(X,.43,Z,.034,.045,.095,P.iron,9)},
 mazza:(g,X,Z)=>{manico(g,X,Z,.12,.52);g.box(X,.48,Z,.05,.06,.11,'#6c747c',9)},
 pala:(g,X,Z)=>{manico(g,X,Z,.0,.62);g.box(X,.6,Z,.085,.13,.012,'#d0a468',9)},
 picco:(g,X,Z)=>{manico(g,X,Z,.1,.55);g.seg([X,.52,Z-.1],[X,.555,Z],.006,.014,P.iron,9,5);g.seg([X,.555,Z],[X,.52,Z+.1],.014,.004,P.iron,9,5)},
 falce:(g,X,Z)=>{manico(g,X,Z,.05,.66);for(let i=0;i<5;i++){const a=i*.28,b=a+.28,R=.17;g.seg([X,.66-R+Math.cos(a)*R,Z+Math.sin(a)*R],[X,.66-R+Math.cos(b)*R,Z+Math.sin(b)*R],.009-.0014*i,.0075-.0014*i,'#c6ced5',9,4)}},
 rete:(g,X,Z)=>{manico(g,X,Z,.02,.66);g.push(X,.7,Z,0,1,Math.PI/2);g.cyl(0,-.008,0,.07,.07,.012,10,P.wd2,9,0);g.pop();g.ball(X,.68,Z,.06,.09,.03,'#d8d2c2',9,8,5,.45,1)},
 verga:(g,X,Z)=>{manico(g,X,Z,0,.66);g.seg([X,.66,Z],[X,.73,Z+.03],.009,.008,P.wd2,9,5);g.seg([X,.73,Z+.03],[X,.7,Z+.075],.008,.006,P.wd2,9,5)},
 forbici:(g,X,Z)=>{for(const q of[-1,1]){g.seg([X+q*.012,.27,Z],[X-q*.014,.4,Z],.006,.002,'#dfe5ea',9,4);g.ball(X+q*.014,.262,Z,.013,.015,.005,'#59616b',9,6,3)}},
 mestolo:(g,X,Z)=>{manico(g,X,Z,.2,.46);g.ball(X,.475,Z+.02,.028,.022,.028,'#b98a52',9,7,4)},
 penna:(g,X,Z)=>{g.seg([X,.28,Z],[X+.02,.4,Z-.03],.004,.012,'#f6f2e6',9,5)},
 pennello:(g,X,Z)=>{g.cyl(X,.24,Z,.005,.006,.15,5,P.wd2,9);g.cyl(X,.39,Z,.009,.002,.035,5,'#c9301f',9)},
 candela:(g,X,Z)=>{g.cyl(X,.27,Z,.014,.012,.11,7,'#f6ecd0',9);g.ball(X,.395,Z,.009,.02,.009,'#ffb340',10,6,4)},
 boccale:(g,X,Z)=>{g.cyl(X,.25,Z,.026,.024,.06,8,'#b98a52',9);g.ball(X,.313,Z,.025,.012,.025,'#fbf4e2',9,7,3)},
 calice:(g,X,Z)=>{g.cyl(X,.255,Z,.016,.004,.01,7,P.gd,9);g.cyl(X,.265,Z,.004,.004,.035,5,P.gd,9);g.cyl(X,.3,Z,.01,.022,.035,8,P.gd,9);g.ball(X,.334,Z,.018,.004,.018,'#7a1f2e',9,7,3)},
 bastone:(g,X,Z)=>{manico(g,X,Z,0,.5);g.ball(X,.51,Z,.016,.016,.016,P.gd,9,6,4)},
 croce:(g,X,Z)=>{manico(g,X,Z,0,.62);g.box(X,.62,Z,.018,.12,.012,P.gd,9);g.box(X,.665,Z,.07,.018,.012,P.gd,9)},
 bilancia:(g,X,Z)=>{g.cyl(X,.25,Z,.005,.005,.12,5,P.gd,9);g.box(X,.37,Z,.13,.007,.007,P.gd,9);for(const q of[-1,1]){g.seg([X+q*.06,.37,Z],[X+q*.06,.32,Z],.002,.002,P.gd,9,3);g.ball(X+q*.06,.315,Z,.024,.01,.024,'#d8b05a',9,7,3)}},
 tenaglia:(g,X,Z)=>{for(const q of[-1,1]){g.seg([X+q*.016,.23,Z],[X-q*.004,.36,Z],.006,.006,'#59616b',9,4);g.seg([X-q*.004,.36,Z],[X+q*.012,.41,Z],.006,.004,'#59616b',9,4)}},
 canna:(g,X,Z)=>{g.seg([X,.22,Z-.05],[X,.4,Z+.25],.007,.008,P.iron,9,5);g.ball(X,.415,Z+.28,.035,.035,.045,'#ffb45a',10,8,5)},
 sega:(g,X,Z)=>{g.box(X,.25,Z+.09,.004,.06,.24,'#cfd6dc',9);g.box(X,.24,Z-.03,.02,.08,.04,P.wd,9)},
 ascia:(g,X,Z)=>{manico(g,X,Z,.12,.5);g.box(X,.42,Z+.035,.012,.085,.06,'#cfd6dc',9)},
 secchio:(g,X,Z)=>{g.cyl(X,.12,Z,.034,.044,.075,8,P.wd,9);g.ball(X,.19,Z,.038,.008,.038,'#8fc3d6',9,7,3);g.seg([X-.04,.19,Z],[X,.262,Z],.003,.003,P.iron,9,3);g.seg([X,.262,Z],[X+.04,.19,Z],.003,.003,P.iron,9,3)},
 fiasco:(g,X,Z)=>{g.ball(X,.265,Z,.026,.03,.026,'#8fbf6a',9,8,5);g.cyl(X,.29,Z,.009,.008,.04,6,'#a8d08a',9)},
 borsaT:(g,X,Z)=>{g.ball(X,.2,Z,.034,.042,.034,'#a5762f',9,8,5);g.cyl(X,.235,Z,.012,.022,.02,7,'#a5762f',9);g.ell(X,.232,Z,.015,.015,.015,.015,.008,7,P.gd)},
 lancia:(g,X,Z)=>{g.cyl(X,0,Z,.009,.009,.84,6,P.wd2,9);g.cyl(X,.84,Z,.02,0,.11,4,'#dbe1e6',9,0)},
 flauto:(g,X,Z)=>g.seg([X-.02,.3,Z],[X-.09,.43,Z-.04],.007,.006,'#d8b47a',9,5)};
const D_=o=>({skirt:1,hair:'#5a3a24',sk:'#e2b08c',...o});
// --- mestieri: uno per edificio
const GENTE={
 hall:{c:'#7a2333',arm:'#3a2a35',trim:P.gd,extra:cat(collana(),libro),hat:zazz('#7a2333','#5a1826'),hair:'#3a2a20'},
 port:{c:'#2f5a7a',arm:'#efe6d0',hat:zazz('#b5301c'),extra:borsa(),w:'tl',tool:T_.bilancia,beard:'#5a3a24',hair:'#5a3a24'},
 outpost:{c:'#5f7a4a',arm:'#d9c9a4',h:'straw',w:'tl',tool:T_.pala,beard:'#6b4526'},
 store:{c:'#8a6a42',arm:'#e2d6b8',apron:'#5f4a34',h:'cap',hc:'#5a4636',extra:libro,beard:'#3a2a20'},
 market:D_({c:'#a8452f',arm:'#efe6d0',h:'veil',hc:'#f6eeda',extra:cat(sopra('#3f7f5a'),cesta(0,['#d8402b','#f0a03a','#7aa040']))}),
 well:D_({c:'#5f8f9a',arm:'#efe6d0',hat:cuffia('#f4ecd8'),w:'tl',tool:T_.secchio}),
 garden:{c:'#5f8a3f',arm:'#efe6d0',h:'straw',apron:'#8a6a42',w:'tl',tool:T_.forbici,extra:cesta(0,['#e0508a','#f0c83a','#f4f1e8'])},
 gabella:{c:'#3a3546',arm:'#3a3546',trim:P.gd,skirt:1,hat:zazz('#1f1b28','#1f1b28'),extra:cat(libro,collana()),w:'tl',tool:T_.borsaT,beard:'#2a201a',hair:'#2a201a'},
 bank:{c:'#1f4a3f',arm:'#1f4a3f',trim:P.gd,skirt:1,hat:zazz('#1f4a3f','#143329'),w:'tl',tool:T_.bilancia,extra:collana(),beard:'#6b5a4a'},
 fisher:{c:'#4a7a8f',arm:'#d9e2e0',h:'cap',hc:'#b5301c',beard:'#d8d2c6',hair:'#c8c0b2',w:'tl',tool:T_.rete},
 hunter:{c:'#4f6b35',arm:'#7a5a38',h:'hood',hc:'#3a5228',w:'bow',beard:'#5a3a24'},
 farm:{c:'#b08a4a',arm:'#efe6d0',h:'straw',w:'tl',tool:T_.falce,beard:'#a87a42'},
 mill:{c:'#efe8d8',arm:'#efe8d8',apron:'#d8ccb0',h:'cap',hc:'#f6f0e0',hair:'#c9bda6',extra:g=>{g.ball(-.05,.39,-.09,.09,.055,.055,'#e6d8b8',9,8,5)}},
 bakery:{c:'#f2ead8',arm:'#f2ead8',apron:'#c9905a',h:'cap',hc:'#ffffff',w:'tl',tool:T_.pala,extra:cesta(0,['#d59a4a','#c9853a'])},
 dairy:D_({c:'#6f8fb0',arm:'#efe6d0',hat:cuffia('#ffffff'),extra:sopra('#4f6f92'),w:'tl',tool:T_.secchio}),
 hopfarm:{c:'#6b8a42',arm:'#efe6d0',h:'straw',extra:cesta(0,['#9ac04a','#b5d468'])},
 brewery:{c:'#a8702a',arm:'#efe6d0',apron:'#5a3a22',beard:'#c9803a',hair:'#c9803a',w:'tl',tool:T_.boccale,big:1.06},
 vineyard:D_({c:'#7a3f6b',arm:'#efe6d0',h:'straw',extra:cesta(0,['#5b2a6b','#7a3a86'])}),
 winery:{c:'#7a2a3a',arm:'#e6d6c0',apron:'#4a1f2a',hat:zucch('#4a1f2a'),w:'tl',tool:T_.calice,beard:'#8a8078',hair:'#8a8078'},
 lumber:{c:'#a5432a',arm:'#a5432a',leg:'#4a5230',h:'cap',hc:'#4a5230',beard:'#6b3a1c',w:'axe',big:1.05},
 sawmill:{c:'#c49a5a',arm:'#efe6d0',apron:'#7a5636',hat:zucch('#8a5f3a'),w:'tl',tool:T_.sega,beard:'#5a3a24'},
 quarry:{c:'#9a9488',arm:'#d9a179',leg:'#5a5248',hat:g=>{g.ell(0,.5,-.002,.062,.066,.064,.068,.014,10,'#d8402b')},w:'tl',tool:T_.mazza,beard:'#7a6a5a',big:1.05},
 claypit:{c:'#b06a41',arm:'#d9a179',leg:'#7a4a30',h:'straw',w:'tl',tool:T_.pala},
 charcoal:{c:'#3a3634',arm:'#8a6a52',apron:'#2a2422',hat:zucch('#4a4038'),w:'tl',tool:T_.pala,sk:'#8a6448',beard:'#1c1614'},
 kiln:{c:'#a4553a',arm:'#d9a179',apron:'#4a2f22',hat:zucch('#5a2a1a'),w:'tl',tool:T_.pala,sk:'#c98a62'},
 glassworks:{c:'#3f8f9a',arm:'#efe6d0',apron:'#5a4632',hat:zucch('#2f6f7a'),w:'tl',tool:T_.canna},
 coalmine:{c:'#4a4a4e',arm:'#8a6a52',leg:'#2f2f33',hat:g=>{g.ball(0,.49,-.004,.066,.05,.066,'#6b4a2e',9,10,4,0,.5);g.ball(0,.52,.055,.012,.014,.01,'#ffc45a',10,6,4)},w:'tl',tool:T_.picco,sk:'#a07a5e'},
 ironmine:{c:'#7a4a38',arm:'#b58a6a',leg:'#4a3228',h:'hood',hc:'#5a3428',w:'tl',tool:T_.picco,beard:'#3a2418'},
 goldmine:{c:'#8a7a4a',arm:'#d9a179',leg:'#5a4a30',h:'hood',hc:'#6b5c34',w:'tl',tool:T_.picco,extra:cesta('#5a4a30',['#f0bd3a','#ffd860'])},
 saltmine:{c:'#e6e2d8',arm:'#d9a179',h:'straw',w:'tl',tool:T_.pala,sk:'#c98a62'},
 smelter:{c:'#5a5046',arm:'#c98a62',apron:'#3a2a20',hat:zucch('#2a2420'),w:'tl',tool:T_.tenaglia,sk:'#c98a62',beard:'#2a1c14',big:1.06},
 toolmaker:{c:'#6b7480',arm:'#c98a62',apron:'#5a3420',w:'tl',tool:T_.mart,beard:'#2e211a',hair:'#2e211a',big:1.06},
 weaponsmith:{c:'#7a2f2a',arm:'#c98a62',apron:'#3a2a24',w:'tl',tool:T_.mart,hat:zucch('#3a2a24'),beard:'#8a4a22',hair:'#8a4a22',big:1.08},
 armorer:{c:'#5f6b7a',arm:'#8b959c',apron:'#4a3426',plate:0,w:'tl',tool:T_.tenaglia,beard:'#4a3a2c',h:'cap',hc:'#3f4854'},
 sheep:{c:'#efe8d8',arm:'#cbbfa4',cape:'#d9ccb0',h:'straw',w:'tl',tool:T_.verga},
 weaver:D_({c:'#4a6fb0',arm:'#efe6d0',hat:cuffia('#f0dca8'),extra:cat(sopra('#c9803a'),g=>{g.push(-.13,.2,.05,0,1,0,1.2);g.cyl(0,-.08,0,.034,.034,.16,9,'#c9301f',9);g.pop()})}),
 tailor:D_({c:'#9b2f5f',arm:'#9b2f5f',trim:P.gd,extra:sbuffi('#d87aa0'),bun:1,w:'tl',tool:T_.forbici,hair:'#3a2418'}),
 apiary:{c:'#e6d8a8',arm:'#e6d8a8',h:'straw',extra:g=>{g.ell(0,.4,0,.075,.08,.1,.1,.1,10,'#f6f0d8')},w:'tl',tool:T_.candela,skirt:1},
 chandler:D_({c:'#d8a83a',arm:'#efe6d0',h:'veil',hc:'#f6eeda',w:'tl',tool:T_.candela,extra:sopra('#a8702a')}),
 scriptorium:{c:'#3a3a3f',arm:'#3a3a3f',skirt:1,hat:zucch('#2a2a2f'),extra:libro,w:'tl',tool:T_.penna,hair:'#8a8078'},
 goldsmith:{c:'#6b2a5a',arm:'#d8b05a',trim:P.gd,skirt:1,hat:zazz('#6b2a5a'),extra:collana(),w:'tl',tool:T_.mart,beard:'#5a4636'},
 artshop:{c:'#8a3a2a',arm:'#efe6d0',hat:g=>{g.ball(.015,.52,-.008,.08,.028,.076,'#2f4a6b',9,10,4)},w:'tl',tool:T_.pennello,apron:'#d8ccb0',beard:'#8a4a22',hair:'#8a4a22',long:1},
 doctor:{c:'#2a2a33',arm:'#2a2a33',skirt:1,trim:'#c9301f',hat:zazz('#a32a2a','#7a1c1c'),extra:cat(borsa('#5a3420')),w:'tl',tool:T_.fiasco,beard:'#d8d2c6',hair:'#d8d2c6'},
 dentist:{c:'#e6dcc4',arm:'#e6dcc4',apron:'#b5402a',hat:zucch('#b5402a'),w:'tl',tool:T_.tenaglia,extra:cat(collana('#ffffff')),beard:'#2e211a'},
 infirmary:D_({c:'#e9e4d6',arm:'#e9e4d6',h:'veil',hc:'#ffffff',belt:'#b5402a',w:'tl',tool:T_.fiasco,extra:g=>{g.box(0,.27,.075,.05,.014,.006,'#c9301f',9);g.box(0,.252,.075,.014,.05,.006,'#c9301f',9)}}),
 bath:D_({c:'#f0ece0',arm:'#e2b08c',bun:1,extra:g=>{g.box(-.13,.2,.05,.1,.07,.08,'#8fc3d6',9)},w:'tl',tool:T_.secchio}),
 tavern:D_({c:'#b5402a',arm:'#efe6d0',hat:cuffia('#f4ecd8'),extra:sopra('#5a3a22'),w:'tl',tool:T_.boccale}),
 arena:{c:'#c9301f',arm:'#efc23a',leg:'#2f4a8f',hat:g=>{for(const q of[-1,1]){g.seg([q*.03,.52,0],[q*.1,.56,0],.03,.016,q>0?'#efc23a':'#2f4a8f',9,6);g.seg([q*.1,.56,0],[q*.12,.5,0],.016,.004,q>0?'#efc23a':'#2f4a8f',9,5);g.ball(q*.121,.492,0,.013,.013,.013,P.gd,9,6,4)}},w:'tl',tool:T_.flauto},
 chapel:{c:'#f4f0e4',arm:'#f4f0e4',skirt:1,trim:P.gd,hat:zucch('#7a2f6d'),cape:'#7a2f6d',w:'tl',tool:T_.croce,extra:g=>g.quad([-.022,.06,.122],[.022,.06,.122],[.02,.36,.07],[-.02,.36,.07],'#d8b05a',9)},
 school:{c:'#5a2a3a',arm:'#5a2a3a',skirt:1,trim:'#e6d8b8',hat:zazz('#2a1f28'),extra:libro,beard:'#b5a996',hair:'#b5a996'},
 academy:{c:'#2f3f6b',arm:'#c9a24a',skirt:1,trim:P.gd,hat:g=>{g.ball(.01,.522,-.006,.085,.026,.08,'#2f3f6b',9,10,4)},extra:cat(libro,collana()),beard:'#e6e0d2',hair:'#e6e0d2',long:1,w:'tl',tool:T_.bastone},
 castle:{c:P.lap,mail:1,tab:P.lap,h:'hel',w:'tl',tool:T_.lancia},tower:{c:'#7a5a38',mail:1,tab:P.lap,h:'hel',w:'xbow'},
 barracks:{c:P.lap,plate:1,tab:P.lap,h:'none',w:'sword',beard:'#2e211a',hair:'#2e211a'},archery:{c:'#4f8f5a',arm:'#efe6d0',h:'hood',hc:'#2f6b3a',w:'bow'},
 siege:{c:'#5a4a3a',arm:'#c98a62',apron:'#2f2620',hat:zucch('#b5301c'),w:'tl',tool:T_.canna,beard:'#3a2418'},bowyer:{c:'#7a6a3a',arm:'#efe6d0',apron:'#8a5f3a',h:'cap',hc:'#4a5230',w:'xbow'},
 powdermill:{c:'#3f3f44',arm:'#6b5a4a',apron:'#2a2a2e',hat:g=>{g.ball(0,.485,-.005,.064,.06,.062,'#8a3a2a',9,10,5,0,.55)},w:'tl',tool:T_.mestolo,sk:'#a07a5e'},stable:{c:'#8a5a2f',arm:'#efe6d0',leg:'#3a2a20',h:'cap',hc:'#5a3420',w:'tl',tool:T_.falce}};
for(const k in GENTE)UM['m_'+k]=g=>man(g,{...GENTE[k],...(k==='castle'||k==='tower'||k==='barracks'?{tab:P.lap,c:P.lap}:{})});
// --- famiglie: uomo, donna, bambino, bambina e anziano per ogni ceto
const bambola=g=>{g.ball(.128,.21,.05,.018,.026,.014,'#d87aa0',9,6,4);g.ball(.128,.245,.05,.014,.014,.014,'#eec3a2',9,6,4)},cerchio=g=>{for(let i=0;i<12;i++){const a=i*.5236,b=a+.5236;g.seg([-.17,.12+Math.sin(a)*.1,Math.cos(a)*.1],[-.17,.12+Math.sin(b)*.1,Math.cos(b)*.1],.006,.006,'#a5703f',9,4)}};
const toppe=g=>{g.box(.05,.2,.076,.034,.036,.006,'#6b5a3a',9);g.box(-.045,.13,.082,.03,.03,.006,'#8a7a5a',9)};
const CETI=[
 [{c:'#97805a',arm:'#cbbd9c',leg:'#6b5c42',boot:'#5a4a36',h:'straw',beard:'#7a5a3a',extra:toppe,w:'fork'},D_({c:'#8a7a55',arm:'#cbbd9c',hat:cuffia('#d9ccaa'),extra:cat(sopra('#6f6244'),cesta(0,['#8aa040','#c96f3a','#d9c08a']))}),{big:.66,c:'#a08a62',arm:'#cbbd9c',leg:'#d9a179',boot:'#d9a179',hair:'#8a5a32',extra:toppe},D_({big:.64,c:'#94805c',arm:'#cbbd9c',hat:cuffia('#cbbd9c'),hair:'#8a5a32'}),{big:.94,c:'#7d7158',arm:'#a89a7c',h:'hood',hc:'#6b604a',beard:'#cfc8ba',hair:'#cfc8ba',w:'tl',tool:T_.bastone}],
 [{c:'#2f6b5a',arm:'#efe6d0',leg:'#7a3a2a',hat:zazz('#a3452a'),extra:borsa(),beard:'#5a3a24'},D_({c:'#b5503a',arm:'#efe6d0',h:'veil',hc:'#fbf4e2',extra:sopra('#3f6b8a')}),{big:.68,c:'#c98a3a',arm:'#efe6d0',leg:'#3f5a7a',hat:zucch('#a3452a'),hair:'#a8713a',extra:cerchio},D_({big:.66,c:'#5f8f7a',arm:'#efe6d0',bun:1,hair:'#a8713a',extra:cat(sopra('#efe2c4',.15),bambola)}),{big:.96,c:'#6b4a5a',arm:'#6b4a5a',skirt:1,h:'cap',hc:'#3a2a35',beard:'#d8d2c6',hair:'#d8d2c6',w:'tl',tool:T_.bastone}],
 [{c:'#7a2333',arm:'#c9a24a',leg:'#2a2a3f',trim:P.gd,hat:zazz('#7a2333','#541623'),cape:'#3a2030',extra:cat(collana(),sbuffi('#a33a4a')),hair:'#3a2418'},D_({c:'#2f6b7a',arm:'#2f6b7a',trim:P.gd,extra:cat(sopra('#8a3a5a'),sbuffi('#7ab5c2'),collana('#fff6e0')),hat:balzo('#d8b05a','#2f6b7a')}),{big:.7,c:'#3f5a8f',arm:'#efe6d0',leg:'#a33a3a',trim:P.gd,h:'beret',hc:'#a33a3a',hair:'#6b4526',cape:'#a33a3a'},D_({big:.68,c:'#c96f8a',arm:'#f4ecd8',trim:P.gd,long:1,hair:'#c99a4a',extra:cat(sopra('#f0d8c4',.15),bambola)}),{big:.97,c:'#3f3a4a',arm:'#3f3a4a',skirt:1,trim:'#c9a24a',hat:zazz('#2a2633'),beard:'#e6e0d2',hair:'#e6e0d2',w:'tl',tool:T_.bastone,extra:collana()}],
 [{c:'#2a2f6b',arm:'#d8b05a',leg:'#f0ece0',boot:'#8f2f2a',trim:P.gd,h:'beret',hc:'#2a2f6b',cape:'#a32a2a',extra:cat(collana(),sbuffi('#4a54a8')),beard:'#4a3020',hair:'#4a3020',w:'tl',tool:T_.bastone},D_({c:'#8f1f3f',arm:'#8f1f3f',trim:P.gd,sk:'#efc8ab',cape:'#e9dfc8',extra:cat(sopra(P.gd),sbuffi('#d8b05a'),collana('#fff6e0')),hat:balzo('#8f1f3f'),long:1,hair:'#a8622a'}),{big:.72,c:'#f0ece0',arm:'#d8b05a',leg:'#8f2f2a',trim:P.gd,h:'beret',hc:'#8f2f2a',cape:'#2a2f6b',hair:'#8a5a32',extra:collana()},D_({big:.7,c:'#e6c86a',arm:'#f6eeda',trim:'#ffffff',sk:'#efc8ab',long:1,hair:'#d8a648',extra:cat(sopra('#f6eeda',.15),sbuffi('#e6c86a'),collana('#fff6e0'))}),{big:.98,c:'#5a2552',arm:'#5a2552',skirt:1,trim:P.gd,h:'beret',hc:'#3a1836',cape:'#e9dfc8',beard:'#f0ece0',hair:'#f0ece0',w:'tl',tool:T_.bastone,extra:collana()}]];
CETI.forEach((F0,l)=>F0.forEach((o,i)=>UM['f'+l+i]=g=>man(g,o)));
const cittadino=l=>'f'+l+[0,1,0,1,2,3,4][Math.floor(Math.random()*7)];
Object.assign(UM,{esat:UM.m_gabella,merc:g=>man(g,{c:'#c9702a',arm:'#efe6d0',trim:P.gd,skirt:1,cape:'#2f5a6b',hat:g=>{g.ball(0,.515,-.004,.078,.045,.078,'#f4ecd8',9,10,6);for(let i=0;i<6;i++){const a=i*1.05;g.seg([Math.cos(a)*.075,.5,Math.sin(a)*.075],[Math.cos(a+.9)*.05,.55,Math.sin(a+.9)*.05],.011,.009,'#e0d2b0',9,4)}g.ball(0,.525,.075,.012,.014,.008,'#c9301f',9,6,4)},beard:'#2a1c14',hair:'#2a1c14',sk:'#b9805a',extra:cat(borsa(),collana())}),
 vip:g=>man(g,{c:'#7a2333',arm:'#c9a24a',skirt:1,trim:P.gd,h:'beret',hc:'#541623',cape:'#2a2030',beard:'#8a7a6a',hair:'#8a7a6a',long:1,extra:cat(collana(),libro),w:'tl',tool:T_.bastone}),vipa:g=>man(g,{c:'#7a2a2a',plate:1,tab:'#7a2a2a',h:'none',cape:'#a32a2a',beard:'#3a2a20',hair:'#3a2a20',w:'sword'}),vipf:UM.f31,
 rebel:g=>man(g,{c:'#7a5a38',arm:'#c9a07a',leg:'#4a3c2c',hat:g=>{g.ell(0,.492,0,.062,.066,.062,.066,.02,10,'#c9301f');g.seg([.05,.5,-.05],[.09,.44,-.1],.012,.004,'#c9301f',9,5)},w:'fork',beard:'#3a2418',extra:toppe}),rebela:g=>man(g,D_({c:'#7d4a3a',arm:'#c9a07a',h:'hood',hc:'#8f2f2a',w:'club',extra:sopra('#5a4636')}))});
