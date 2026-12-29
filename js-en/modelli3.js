// Porto, castello, pescatore e segheria: modelli rifatti, con un aspetto diverso a ogni livello
{const due=(g,a,b,c,d,col,m)=>{g.quad(a,b,c,d,col,m);g.quad(d,c,b,a,col,m)}, V3=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// barca di legno a fasciame: L lunghezza, prua verso +z
const barca=(g,x,y,z,r,L=1,c='#8a5a34',o={})=>{g.push(x,y,z,r,L);const n=8,S=[],f=t=>[Math.pow(Math.sin(Math.min(1,.16+t*.92)*Math.PI),.62)*.2,.17+Math.pow(Math.abs(t-.42)*1.5,2)*.14];for(let i=0;i<=n;i++){const t=i/n,[w,h]=f(t);S.push([-.5+t,i===n?.004:w,h])}
  for(let i=0;i<n;i++){const[z0,w0,h0]=S[i],[z1,w1,h1]=S[i+1];for(const s of[-1,1]){const A=[s*w0,h0,z0],B=[s*w1,h1,z1],C=[s*w1*.86,h1*.55,z1],D=[s*w0*.86,h0*.55,z0],E=[s*w1*.35,0,z1*.93],F=[s*w0*.35,0,z0*.93];due(g,A,B,C,D,o.r||'#b3492f',3);due(g,D,C,E,F,c,3);g.seg(A,B,.018,.018,'#e3d2a4',3,4)}due(g,[-w0*.8,.06,z0],[w0*.8,.06,z0],[w1*.8,.06,z1],[-w1*.8,.06,z1],'#a87a4c',3)}
  const[z0,w0,h0]=S[0];due(g,[-w0,h0,z0],[w0,h0,z0],[w0*.35,0,z0*.93],[-w0*.35,0,z0*.93],c,3);for(const t of[-.22,.08])g.box(0,.12,t,.34,.025,.09,'#c69657',3);
  if(o.vela){g.cyl(0,.05,.1,.022,.014,1.05,6,P.wd2,3);g.seg([0,.5,-.34],[0,1.18,.34],.014,.01,P.wd2,3,4);due(g,[.01,.52,-.33],[.01,1.16,.33],[.1,.62,.36],[.12,.3,-.1],o.vela,9)}else{for(const s of[-1,1])g.seg([s*.1,.17,-.3],[s*.12,.17,.32],.011,.011,'#d0a468',3,4)}
  if(o.reti){for(let i=0;i<6;i++)g.blob((hsh(i,1)-.5)*.16,.11,-.32+hsh(i,2)*.22,.07,.05,.07,i%2?'#6f8f93':'#88a5a6',9)}g.pop()};
// rete stesa ad asciugare fra due pali
const rete=(g,x0,z0,x1,z1,h,y=0)=>{for(const[x,z]of[[x0,z0],[x1,z1]])g.cyl(x,y-.05,z,.028,.022,h+.12,5,P.wd2,3);const n=7,p=(i,j)=>[lerp(x0,x1,i/n),y+h-j*.13-Math.sin(i/n*Math.PI)*.09*(1-j*.12),lerp(z0,z1,i/n)];for(let j=0;j<4;j++)for(let i=0;i<n;i++)g.seg(p(i,j),p(i+1,j),.007,.007,j?'#7d9aa0':'#5e4a34',9,3);for(let i=0;i<=n;i++)for(let j=0;j<3;j++)g.seg(p(i,j),p(Math.min(n,i+(j%2?1:0)),j+1),.006,.006,'#8fa9ad',9,3);for(let i=1;i<n;i+=2)g.ball(...p(i,3),.03,.03,.03,'#c8763a',0,6,4)};
// pesce appeso o steso
const pesce=(g,x,y,z,s=1,c='#a9b9c2')=>{g.push(x,y,z,0,s);g.ball(0,-.07,0,.022,.075,.035,c,0,6,5);g.tri([0,-.13,0],[.0,-.2,.04],[0,-.2,-.04],c,9);g.tri([0,-.2,-.04],[0,-.2,.04],[0,-.13,0],c,9);g.pop()};
const palo=(g,x,z,h=.42,y=0)=>{g.cyl(x,-1.05,z,.058,.052,1.05+y+h,7,P.wd2,3);g.cyl(x,y+h,z,.066,.05,.035,7,'#d8cba8')};
const assi=(g,x,y,z,w,d,ax='z')=>{const n=Math.max(2,Math.round((ax==='z'?d:w)/.17));for(let i=0;i<n;i++){const c=['#a97a4a','#9a6d40','#b38656'][Math.floor(hsh(i,x*3+z)*3)];ax==='z'?g.box(x,y,z-d/2+d*(i+.5)/n,w+.06*hsh(i,2),.055,d/n*.9,c,3):g.box(x-w/2+w*(i+.5)/n,y,z,w/n*.9,.055,d+.06*hsh(i,2),c,3)}};
const lanterna=(g,x,y,z,h=.8)=>{g.cyl(x,y,z,.028,.022,h,6,P.iron);g.box(x,y+h,z,.13,.02,.13,P.iron);g.box(x,y+h+.02,z,.09,.13,.09,'#ffc45a',10);g.cyl(x,y+h+.15,z,.1,0,.08,4,P.iron,0,0)};

// ---- PORTO: +z verso il mare
MODEL.port=(g,l)=>{const Q=['#a89f8c','#b3a994','#c2b69c'][l],Qt=['#b9b09c','#c8bea8','#d6cbb2'][l];
  // banchina a blocchi con cordolo, scale e bitte
  g.box(0,-1.15,.55,3,1.12,1.9,Q,1);g.box(0,-.05,.55,3.05,.1,1.95,Qt,12);g.box(0,-.32,-.75,2.96,.4,1.44,'#b09a74',11);g.box(0,.05,1.47,3.06,.07,.12,PS,1);for(const s of[-1,1])g.box(s*1.47,.05,.55,.12,.07,1.95,PS,1);
  for(const x of[-1.25,-.72,.72,1.25]){g.cyl(x,.1,1.33,.085,.06,.13,8,'#3f3b38');g.cyl(x,.23,1.33,.1,.09,.05,8,'#56504b')}for(let i=0;i<5;i++)g.box(-1.12,-.12-i*.14,1.58+i*.11,.6,.14,.13,Qt,1);
  // pontile: tavole posate una a una, pali con testa chiara, corde
  const pie=l>1;if(pie){g.box(0,-1.15,3,.96,1.19,2.94,Q,1);g.box(0,.03,3,1.02,.08,2.98,Qt,12);g.box(0,-1.15,4.5,2.5,1.19,.86,Q,1);g.box(0,.03,4.5,2.56,.08,.92,Qt,12);for(let i=0;i<3;i++)for(const s of[-1,1]){g.push(s*.485,-.55,2.1+i*.8,s*Math.PI/2);fan(g,0,0,0,.26,'#4a4338',0,7);g.box(0,-.5,-.01,.52,.5,.02,'#4a4338');g.pop()}}
  else{for(const x of[-.36,.36])g.box(x,-.06,3.05,.09,.09,3.1,P.wd2,3);assi(g,0,.03,3.02,.92,3.04);g.box(0,-.06,4.5,2.4,.09,.09,P.wd2,3);assi(g,0,.035,4.5,2.5,.84,'x')}
  for(const z of[1.85,2.75,3.65])for(const s of[-1,1])palo(g,s*.5,z,.24,.08);for(const x of[-1.2,1.2])for(const z of[4.12,4.88])palo(g,x,z,.34,.08);
  for(const s of[-1,1]){let p=null;for(const z of[1.85,2.75,3.65]){const q=[s*.5,.27,z];if(p)for(let i=0;i<5;i++){const a=V3(p,q,i/5),b=V3(p,q,(i+1)/5);a[1]-=Math.sin(i/5*Math.PI)*.1;b[1]-=Math.sin((i+1)/5*Math.PI)*.1;g.seg(a,b,.012,.012,'#cbb78a',0,4)}p=q}}
  // merci sul molo
  barrel(g,-.95,4.4,1.1);barrel(g,-.76,4.62,1);crate(g,.88,4.5,1.2,.1);crate(g,.66,4.66,.9,.1);sack(g,.95,4.75);
  // dogana e fondachi, sempre più grandi
  if(!l){houseG(g,{x:-.62,z:-.72,w:1.45,d:1.02,h:.78,wall:'#d8bd8c',rf:'#c07a4c',rh:.85,door:0});g.push(-.62,0,-.18);loggia(g,0,.2,1.4,3,.42,.34,{c:'#c9b78f',r:.036});g.pop();
    g.push(.86,0,-.78);assito(g,.86,.86,.56,'#a27c50');scandole(g,.86,.86,.56,.42,'z');g.box(0,.02,.44,.46,.42,.03,'#3a2a1c');g.pop();tenda(g,.86,.62,-.34,.8,.34,'#b8452f')}
  else if(l===1){const h=pal(g,{x:-.42,z:-.82,w:1.95,d:.95,fl:2,fh:.5,wall:'#e3c288',rf:P.red,rh:.32,door:0});g.push(-.42,0,-.3);loggia(g,0,.24,1.9,4,.46,.36,{r:.04,tondi:1});g.pop();g.box(1.02,0,-.85,.62,1.75,.62,'#cfae7e',1);g.box(1.02,1.75,-.85,.74,.07,.74,PS);altana(g,1.02,1.82,-.85,.62,.62);win(g,1.02,1.05,-.535,0,1.1);uscio(g,1.02,-.53,.24,.4);banner(g,-1.3,h,-.4,P.lap,.8)}
  else{const h=pal(g,{x:-.4,z:-.85,w:2.05,d:1,fl:3,fh:.48,wall:'#efdcb2',base:'#c4b592',bi:1,rf:P.sl,rh:.34,door:0});g.push(-.4,0,-.28);loggia(g,0,.26,2,5,.5,.38,{r:.042,tondi:1,rf:P.sl});g.pop();
    g.box(1.06,0,-.85,.66,2.5,.66,'#e6cf9f',1);for(const y of[.9,1.7])g.box(1.06,y,-.85,.74,.05,.74,PS);g.push(1.06,2.1,-.51,0,1,Math.PI/2);g.cyl(0,0,0,.21,.21,.03,16,P.gd);g.cyl(0,.03,0,.17,.17,.01,16,'#f4ecd6');g.box(0,.04,-.05,.02,.01,.12,P.dk);g.box(.04,.04,0,.08,.01,.02,P.dk);g.pop();g.box(1.06,2.5,-.85,.8,.08,.8,PS);altana(g,1.06,2.58,-.85,.56,.56,P.sl);banner(g,1.06,3.15,-.85,P.lap,.7);banner(g,-1.25,h,-.45,P.lap,.7);
    for(const s of[-1,1]){g.cyl(s*1.05,.1,1.05,.05,.04,.95,8,P.wh);g.box(s*1.05,1.05,1.05,.13,.04,.13,PS);g.ball(s*1.05,1.18,1.05,.07,.09,.07,P.gd,0,8,6)}}
  // gru a ruota
  g.push(1.05,.05,.62,.28);g.box(0,0,0,.52,.07,.6,P.wd2,3);for(const s of[-1,1])g.seg([s*.2,.05,-.22],[s*.03,1.25,.02],.04,.032,P.tm,3,6);g.cyl(0,.05,.04,.055,.045,1.42,7,P.tm,3);g.seg([0,1.3,.02],[0,1.75,.92],.045,.034,P.tm,3,6);g.seg([0,.75,.04],[0,1.55,.52],.03,.028,P.wd2,3,5);g.push(-.24,.42,-.05,0,1,0,Math.PI/2);for(const y of[-.06,.05])for(let i=0;i<12;i++){const a=i*.5236,b=a+.5236;g.seg([Math.cos(a)*.31,y,Math.sin(a)*.31],[Math.cos(b)*.31,y,Math.sin(b)*.31],.022,.022,P.wd,3,4)}for(let i=0;i<6;i++){const a=i*1.047;g.seg([0,0,0],[Math.cos(a)*.31,0,Math.sin(a)*.31],.014,.014,P.wd2,3,4)}g.pop();g.seg([0,1.73,.9],[0,.72,.9],.009,.009,'#cbb78a',0,3);g.box(0,.5,.9,.24,.2,.24,'#b98a52',3);g.box(0,.68,.9,.26,.03,.26,P.wd2,3);g.pop();
  // vita sulla banchina
  crate(g,-.35,.55,1.2,.05);crate(g,-.12,.6,1,.05);crate(g,-.3,.56,.9,.29);barrel(g,.3,.5,1.1);barrel(g,.5,.62,1);sack(g,-.62,.72);sack(g,-.74,.6);sack(g,-.68,.86);for(let i=0;i<4;i++)g.seg([-1.28,.1,.2+i*.05],[-1.0,.1,.2+i*.05],.025,.025,'#cbb78a',9,5);
  rete(g,-1.36,.35,-1.36,1.05,.62,.05);
  // faro: lanterna di ferro, poi torre in pietra sempre più alta
  if(!l)lanterna(g,-1.2,.42,4.88,.55);else{const H=l>1?1.55:1.05,R=l>1?.3:.25;g.push(-.98,.08,4.52);g.cyl(0,-.1,0,R*1.25,R,.3,12,PD,1);g.cyl(0,.2,0,R*.92,R*.68,H,12,l>1?'#efe3c8':'#d6c7a4',1);if(l>1)for(const y of[.55,1.1])g.cyl(0,.2+y*H/1.6,0,R*(.9-.15*y),R*(.87-.15*y),.13,12,'#b8452f',5);g.cyl(0,.2+H,0,R*1.02,R*1.05,.07,12,PS);for(let i=0;i<6;i++){const a=i*1.047;g.cyl(Math.cos(a)*R*.62,.27+H,Math.sin(a)*R*.62,.014,.014,.26,4,P.iron)}g.cyl(0,.27+H,0,R*.45,R*.45,.24,8,'#ffc45a',10);g.cyl(0,.53+H,0,R*.95,0,.24,12,P.red,2,0);g.ball(0,.8+H,0,.035,.035,.035,P.gd,0,6,5);g.pop()}
  barca(g,1.02,-.42,2.35,.12,1.05,'#7f5230',{reti:1});if(l)barca(g,-1.02,-.42,2.6,2.95,1.15,'#6f4a30',{r:'#2f5a86',vela:'#ead9b0'});banner(g,-1.34,.1,1.3,P.lap,1.45)};

// ---- PESCATORE: fila dietro a terra, davanti in acqua
MODEL.fisher=(g,l)=>{const mare=-.36;
  // riva: ghiaia, muretto e impalcato su pali
  g.box(0,-.3,-.56,1.86,.32,.92,'#b39a6e',11);for(let i=0;i<9;i++)g.blob(-.85+i*.21,-.02,-.08+hsh(i,3)*.14,.12,.08,.1,['#a39a88','#8f8778','#b5ab97'][i%3],1,i);
  for(const x of[-.86,-.3,.3,.86])for(const z of[.12,.78])palo(g,x,z,z>.5&&Math.abs(x)>.5?.32:.0,.05);for(const z of[.12,.78])g.box(0,-.04,z,1.82,.07,.07,P.wd2,3);assi(g,0,.04,.42,1.84,.86,'x');
  // pontile
  for(const z of[1.35,1.95])for(const x of[.06,.5])palo(g,x,z,z>1.5?.3:.0,.05);for(const x of[.1,.46])g.box(x,-.04,1.4,.06,.06,1.2,P.wd2,3);assi(g,.28,.04,1.42,.5,1.2);for(const s of[-.04,.04])g.seg([.55,.05,1.55+s*3],[.55,-.6,1.55+s*3],.014,.014,P.wd2,3,4);for(let i=0;i<4;i++)g.seg([.55,-.05-i*.12,1.43],[.55,-.05-i*.12,1.67],.011,.011,P.wd,3,4);
  if(!l){ // casotto di assi con tetto di scandole e barca rovesciata a fare da tettoia
    g.push(-.34,.02,-.42);assito(g,1.0,.86,.62,'#9a835f');for(let i=0;i<8;i++)g.box(-.44+i*.126,.04,.436,.012,.54,.01,'#6d583b',3);scandole(g,1.0,.86,.62,.5);uscio(g,.16,.44,.24,.42);scuro(g,-.24,.3,.44);camino(g,-.3,.5,-.22,.62,.14,'#a39a88');g.pop();
    for(const z of[-.72,-.1])g.box(.78,0,z,.05,.5,.05,P.tm,3);due(g,[.2,.72,-.86],[.2,.72,.04],[.94,.5,.04],[.94,.5,-.86],SCA,3);for(let i=0;i<4;i++)g.box(.3+i*.17,.7-i*.05,-.41,.02,.03,.92,'#6b523b',3)}
  else if(l===1){ // casa a due piani con la rimessa per la barca al piano d'acqua
    houseG(g,{x:-.3,z:-.4,w:1.12,d:.92,h:1.12,wall:'#9fc0c6',rf:P.red,fl:2,rh:.8,door:0});uscio(g,-.3,.075,.24,.4);tenda(g,-.3,.66,.06,.72,.3,'#2f5a86');g.push(.6,0,-.46);g.box(0,0,0,.62,.62,.8,'#c9b48a',1);fan(g,0,.3,.405,.2,'#2b2018',0,7);g.box(0,.02,.4,.4,.29,.012,'#2b2018');scandole(g,.62,.8,.62,.34,'z');g.pop()}
  else{ // pescheria in muratura con loggia di vendita e torretta di vedetta dei tonni
    const h=pal(g,{x:-.28,z:-.46,w:1.2,d:.84,fl:2,fh:.5,wall:'#e4ebe2',base:'#b9ad93',rf:P.sl,rh:.3,door:0});g.push(-.28,.03,0);loggia(g,0,.1,1.16,3,.44,.2,{r:.036,tondi:1,rf:P.sl});g.pop();g.box(.68,-.05,-.52,.46,1.6,.46,'#d5c4a0',1);win(g,.68,.95,-.285,0,1);g.box(.68,1.55,-.52,.56,.06,.56,PS);altana(g,.68,1.61,-.52,.46,.46,P.sl);banner(g,-.8,h,-.2,P.lap,.6)}
  // rastrelliera del pesce, reti, nasse e ceste
  g.push(-.52,.09,.62,.06);for(const x of[-.3,.3]){g.seg([x,0,-.1],[x,.5,0],.018,.018,P.wd2,3,4);g.seg([x,0,.1],[x,.5,0],.018,.018,P.wd2,3,4)}g.seg([-.36,.49,0],[.36,.49,0],.016,.016,P.wd,3,4);for(let i=0;i<7;i++)pesce(g,-.27+i*.09,.48,0,.95,['#a9b9c2','#c2a08a','#8fa5b2'][i%3]);g.pop();
  rete(g,.86,.16,.86,.8,.6,.09);for(let i=0;i<3;i++){const x=.42+i*.17,z=.2+(i%2)*.12;g.cyl(x,.09,z,.07,.09,.11,9,'#a8854e',4);for(let k=0;k<4;k++)g.blob(x+Math.cos(k*1.57)*.035,.21,z+Math.sin(k*1.57)*.035,.045,.025,.022,k%2?'#a9b9c2':'#7f98a5')}
  g.push(.05,.09,.66,.5);for(let i=0;i<3;i++)g.cyl(0,i*.075,0,.1-i*.012,.095-i*.012,.07,9,i%2?'#8d6f45':'#a08050',4);g.pop();barrel(g,-.82,.24,1);sack(g,.72,-.02);lanterna(g,.52,.36,1.95,.32);
  barca(g,-.36,mare,1.5,.18,1.12,'#7f5230',{reti:1,r:l>1?'#2f7a5a':'#b3492f'});if(l)barca(g,.98,mare,1.42,-.12,1.0,'#6f4a30',{r:'#2f5a86',vela:'#ead9b0'})};

// ---- SEGHERIA
MODEL.sawmill=(g,l)=>{g.box(0,-.3,0,1.84,.32,1.84,l?'#a89b80':'#94794f',l?12:11);for(let i=0;i<14;i++)g.blob((hsh(i,1)-.5)*1.2,.03,.25+hsh(i,2)*.5,.1,.025,.08,'#d9b878',4,i); // segatura
  const tronco=(x,y,z,L,r=.085,ry=0)=>{g.push(x,y,z,ry,1,0,Math.PI/2);g.cyl(0,-L/2,0,r,r*.94,L,9,'#7d5535',3);for(const s of[-1,1])g.cyl(0,s*(L/2+.001)-(s<0?.006:0),0,r*.9,r*.86,.008,9,'#dcb67c');g.pop()};
  const pila=(x,z,n,w,d,r=0)=>{g.push(x,0,z,r);for(let i=0;i<n;i++){if(i%2===0)for(const s of[-.35,.35])g.box(s*w,.02+i*.05,0,.05,.02,d,P.wd2,3);for(let k=0;k<3;k++)g.box(0,.04+i*.05,-d/2+d*(k+.5)/3,w*(1-.05*hsh(i,k)),.035,d/3*.9,['#d9ae72','#c99a5c','#e2bd86'][(i+k)%3],3)}g.pop()};
  if(!l){ // cavalletto da sega a mano sotto una tettoia di scandole
    for(const x of[-.74,.06,.78])for(const z of[-.78,.16]){g.cyl(x,-.05,z,.055,.045,z<0?.86:.72,7,P.tm,3);g.seg([x,.52,z],[x+(x>0?-.18:.18),.74,z],.022,.022,P.wd2,3,4)}for(const z of[-.78,.16])g.box(.02,z<0?.8:.67,z,1.66,.07,.07,P.wd2,3);
    g.push(.02,.76,-.31);const n=9;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n+.03,y=t=>.36-Math.abs(t-.42)*(t<.42?.75:.5),z=t=>-.62+t*1.0;due(g,[-.96,y(t0)+.02,z(t0)],[.96,y(t0)+.02,z(t0)],[.96,y(t1),z(t1)],[-.96,y(t1),z(t1)],i%2?'#8a6d50':'#7a5f45',3)}g.box(0,.35,-.19,1.98,.06,.1,'#5f4a35',3);g.pop();
    // tronco sul cavalletto e segone con telaio
    for(const x of[-.42,.5]){g.seg([x,0,-.5],[x,.52,-.28],.035,.03,P.wd2,3,5);g.seg([x,0,-.06],[x,.52,-.28],.035,.03,P.wd2,3,5)}tronco(.04,.6,-.28,1.35,.1);g.push(.12,.62,-.28,0,1,.0);for(const s of[-1,1])g.box(0,-.42,s*.17,.03,.86,.03,P.wd,3);for(const y of[-.42,.42])g.box(0,y,0,.035,.035,.38,P.wd,3);g.box(0,-.4,0,.008,.82,.07,'#cfd6dc');g.pop();
    for(let i=0;i<4;i++)tronco(-.42+(i%2)*.0,.09+(i>2)*.16,.5+(i%3)*.18+(i>2)*.1,.86);pila(.56,.56,5,.62,.42,.05);g.cyl(-.78,0,.2,.12,.12,.22,9,'#7d5535',3);g.cyl(-.78,.22,.2,.115,.115,.006,9,'#dcb67c');g.seg([-.78,.24,.2],[-.66,.5,.14],.014,.012,P.wd,3,4);g.box(-.795,.215,.205,.1,.06,.025,'#aeb6bd');sack(g,.84,.12);return}
  // mulino da sega: canale, ruota, telaio con lame e carrello
  const br=l>1,H=br?1.12:.86;g.push(.12,0,-.28);if(br){g.box(0,0,-.42,1.42,H,.12,'#c9765a',1);for(const x of[-.65,-.22,.22,.65])g.box(x,0,.42,.13,H*.55,.13,PS,1);for(let i=0;i<3;i++)arcoG(g,-.65+i*.435+.065,-.65+(i+1)*.435-.065,H*.55,H,.42,.13,'#c9765a',1);for(const s of[-1,1])g.box(s*.65,0,-.18,.12,H,.5,'#c9765a',1);g.box(0,H,0,1.5,.05,1.02,PS);coppi(g,0,H+.05,0,1.42,.42,.94,P.red);for(const x of[-.35,.35])win(g,x,.5,-.485,2)}
  else{g.box(0,0,-.42,1.42,.42,.1,'#b7a98f',1);g.box(0,.42,-.42,1.42,H-.42,.07,'#a27c50',3);for(const x of[-.66,0,.66]){g.box(x,0,.4,.085,H,.085,P.tm,3);g.seg([x,H-.28,.4],[x+(x>0?-.22:.22),H,.4],.025,.025,P.wd2,3,4)}for(const s of[-1,1])g.box(s*.66,0,-.36,.085,H,.085,P.tm,3);g.box(0,H-.04,.4,1.5,.08,.09,P.wd2,3);scandole(g,1.42,.9,H,.5)}
  // banco e lame verticali
  g.box(.02,.3,.02,1.36,.05,.26,P.wd,3);for(const x of[-.55,.55])for(const z of[-.08,.12])g.box(x,0,z,.05,.3,.05,P.wd2,3);tronco(-.02,.43,.02,1.1,.085);for(const s of[-1,1])g.box(.16,.2,.02+s*.17,.045,.62,.045,P.tm,3);for(const y of[.2,.78])g.box(.16,y,.02,.05,.05,.4,P.tm,3);for(const z of[-.06,.02,.1])g.box(.16,.24,z,.05,.55,.008,'#d5dce1');g.pop();
  // ruota con canaletta su cavalletti
  const R=br?.5:.44;ruota(g,-.86,R-.02,-.3,R,Math.PI/2,.17);g.push(-.86,R-.02,-.3,0,1,0,Math.PI/2);g.cyl(0,-.42,0,.035,.035,.5,7,P.tm,3);g.pop();for(const z of[-.86,-.42]){g.box(-.86,-.05,z,.05,R*2+.02,.05,P.wd2,3)}g.box(-.86,R*2-.02,-.62,.2,.04,.62,P.wd,3);for(const s of[-1,1])g.box(-.86+s*.095,R*2+.01,-.62,.02,.07,.62,P.wd2,3);g.box(-.86,R*2+.02,-.62,.16,.03,.62,'#6fb3cc');due(g,[-.94,R*2+.03,-.31],[-.78,R*2+.03,-.31],[-.78,.1,-.1],[-.94,.1,-.1],'#9ad0e0',9);g.box(-.86,-.03,.02,.3,.05,1.1,'#5b9dbd');
  pila(.42,.6,br?9:7,.72,.36);pila(-.32,.66,br?6:4,.5,.34,.08);for(let i=0;i<(br?6:4);i++)tronco(.55,.1+(i>3?.32:i>1?.16:0),.86-(i%2)*.17-(i>1)*.0,.6,.08);
  if(br){g.push(.86,0,.2);g.cyl(0,0,0,.045,.035,1.3,7,P.tm,3);g.seg([0,1.25,0],[-.5,1.45,.3],.03,.024,P.tm,3,5);g.seg([-.48,1.44,.29],[-.48,.78,.29],.008,.008,'#cbb78a',0,3);g.pop();tronco(.38,.74,.49,.6,.07);camino(g,.62,.9,-.55,.95,.15,'#c9765a')}};

// ---- CASTELLO
const K0=MODEL.castle;
const palizz=(g,x0,z0,x1,z1,h=.95)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/.145);for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),z=lerp(z0,z1,i/n),H=h+.12*(hsh(i,x0+z0)-.5);g.cyl(x,-.1,z,.078,.07,H+.1,6,['#86603a','#7a5532','#90693f'][i%3],3,0);g.cyl(x,H,z,.07,0,.17,6,'#a27a4c',3,0)}g.push((x0+x1)/2,0,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0));for(const y of[.3,.72])g.box(0,y,-.085,L,.05,.04,P.wd2,3);g.pop()};
const torreL=(g,x,z,h,s=.62)=>{g.push(x,0,z);for(const a of[-1,1])for(const b of[-1,1])g.box(a*s*.42,-.1,b*s*.42,.1,h+.1,.1,P.tm,3);for(let i=0;i<4;i++){g.push(0,0,0,i*Math.PI/2);g.seg([-s*.4,.1,s*.43],[s*.4,h*.55,s*.43],.028,.028,P.wd2,3,4);g.seg([s*.4,.1,s*.43],[-s*.4,h*.55,s*.43],.028,.028,P.wd2,3,4);g.pop()}g.box(0,h*.58,0,s*1.02,.42*h,s*1.02,'#94703f',3);g.box(0,h,0,s*1.3,.07,s*1.3,P.wd2,3);for(let i=0;i<4;i++){g.push(0,h+.07,0,i*Math.PI/2);for(let k=-2;k<3;k++)g.box(k*s*.25,0,s*.6,s*.2,.26,.05,k%2?'#86603a':'#9a7446',3);g.box(0,0,s*.55,.06,.62,.06,P.tm,3);g.pop()}for(const a of[-1,1])for(const b of[-1,1])g.box(a*s*.56,h+.07,b*s*.56,.07,.6,.07,P.tm,3);g.hip(0,h+.66,0,s*1.5,.52,s*1.5,SCA,3,.05);g.pop()};
MODEL.castle=(g,l)=>{if(l){K0(g,l);if(l===1){ // rocca: fossato asciutto, ponte e tende nel cortile
      for(const s of[-1,1]){g.push(s*.95,.18,1.0,s*.4);g.cyl(0,0,0,.26,.24,.2,8,'#efe4c8',9);g.cyl(0,.2,0,.3,0,.34,8,s>0?P.lap:'#b8452f',9,0);g.pop()}}
    if(l>1){for(const s of[-1,1]){cipresso(g,s*.72,1.5,.75);siepe(g,s*.72,1.12,.5,.12,.12);vaso(g,s*.3,1.32)}}
    if(l>=3){ // castello ducale: loggia d'onore sulla cortina, garitte e seconda torre
      g.box(1.08,.2,-1.1,.56,2.35,.56,'#c47e5c',1);g.box(1.08,2.55,-1.1,.7,.08,.7,PS);g.push(1.08,2.63,-1.1);ghib(g,.7,.7,0,'#c47e5c',.12);coppi(g,0,0,0,.46,.26,.46,P.sl);g.pop();win(g,1.08,1.9,-.815,0,1.2);banner(g,1.08,2.9,-1.1,P.lap,.8);
      for(const s of[-1,1]){for(const z of[-1,0,1]){g.push(s*2.2,.95,z*.95);g.cyl(0,-.2,0,.04,.16,.2,8,PS,0,0);g.cyl(0,0,0,.16,.15,.34,8,'#d99a78',1);g.cyl(0,.34,0,.2,0,.24,8,P.red,2,0);g.pop()}g.push(s*1.25,.62,2.2);loggia(g,0,0,.9,3,.26,.12,{r:.028,tetto:0});g.pop();lanterna(g,s*.62,.05,2.55,.55)}}
    return}
  // mastio di legno su terrapieno, con palizzata, porta a due torri e corte abitata
  g.box(0,-.42,0,4.7,.44,4.7,'#8d7550',11);g.box(0,-.02,.1,4.1,.05,4.1,'#a48a60',11);
  const E=2.16;palizz(g,-E,-E,E,-E);palizz(g,-E,-E,-E,E);palizz(g,E,-E,E,E);palizz(g,-E,E,-.78,E);palizz(g,.78,E,E,E);for(const[x,z,w,d]of[[0,-1.98,4,.26],[-1.98,0,.26,4],[1.98,0,.26,4]]){g.box(x,.5,z,w,.045,d,'#b38656',3)}for(let i=-3;i<4;i++)for(const s of[-1,1])g.box(s*1.88,0,i*.6,.05,.5,.05,P.wd2,3);
  // contrafforte di terra
  for(const[x,z,w,d]of[[0,-2.3,4.5,.18],[-2.3,0,.18,4.5],[2.3,0,.18,4.5]])g.box(x,-.12,z,w,.3,d,'#7f8f47',0);
  // porta
  for(const s of[-1,1])torreL(g,s*.62,2.08,1.32,.56);g.box(0,.98,2.08,.78,.1,.5,P.wd2,3);g.box(0,1.08,2.28,.74,.24,.05,'#94703f',3);for(const s of[-1,1]){g.push(s*.33,0,2.24,s*.55);g.box(-s*.17,.03,0,.34,.84,.05,'#7a5532',3);for(const y of[.2,.6])g.box(-s*.17,y,.03,.32,.05,.015,P.iron);g.pop()}g.box(0,1.36,2.3,.34,.36,.03,P.lap,9);g.box(0,-.05,2.42,.72,.06,.5,'#a97a4a',3);
  // mastio: zoccolo di pietra, tre piani di legno, ballatoio sporgente e tetto alto
  g.push(-.22,0,-.62);g.box(0,-.05,0,2.02,.34,1.92,'#8f8778',1);g.box(0,.22,0,1.86,.5,1.76,'#a39a88',1,.97);spigoli(g,1.84,1.74,.66,'#b7ad99');
  g.box(0,.7,0,1.66,1.12,1.56,'#8f6a3e',3);for(let i=0;i<9;i++)for(const s of[-1,1]){g.box(-.74+i*.185,.7,s*.785,.028,1.12,.02,'#6d4f2e',3);if(i<8)g.box(s*.835,.7,-.65+i*.186,.02,1.12,.028,'#6d4f2e',3)}for(const y of[.7,1.24])g.box(0,y,0,1.74,.07,1.64,P.wd2,3);
  for(const x of[-.5,0,.5])for(const s of[-1,1])win(g,x,1.36,s*.79,s>0?0:2,.95);for(const z of[-.4,.4])for(const s of[-1,1])win(g,s*.84,1.36,z,s>0?1:3,.95);
  for(let i=0;i<7;i++)for(const s of[-1,1]){g.seg([-.75+i*.25,1.6,s*.78],[-.75+i*.25,1.82,s*.98],.026,.026,P.tm,3,4);if(i<6)g.seg([s*.83,1.6,-.62+i*.25],[s*1.03,1.82,-.62+i*.25],.026,.026,P.tm,3,4)}
  g.box(0,1.82,0,2.14,.07,2.04,P.wd2,3);g.box(0,1.89,0,2.04,.44,1.94,'#a27c4c',3);for(let i=0;i<9;i++)for(const s of[-1,1]){g.box(-.88+i*.22,1.98,s*.975,.1,.12,.012,'#2b2018');if(i<8)g.box(s*1.025,1.98,-.77+i*.22,.012,.12,.1,'#2b2018')}g.box(0,2.33,0,2.1,.05,2,P.tm,3);
  scandole(g,2.0,1.9,2.38,.92);for(const s of[-1,1]){g.push(s*.45,2.62,.62);g.box(0,0,0,.26,.24,.3,'#a27c4c',3);qd(g,0,.04,.152,.14,.15,P.win,6);g.gable(0,.24,0,.28,.16,.34,SCA,3,LEG[0],3,'z',.05);g.pop()}camino(g,.62,2.3,-.45,1.15,.22,'#9a9180');
  // scala e porta al primo piano
  for(let i=0;i<6;i++)g.box(.3+i*.0,.0,1.42-i*.1,.5,.12+i*.105,.11,'#a39a88',1);g.box(.3,.66,.92,.56,.06,.26,P.wd2,3);uscio(g,.3,.8,.3,.0);g.push(.3,.72,.79);g.box(0,0,0,.36,.5,.04,P.tm,3);g.box(0,.01,.015,.28,.44,.03,'#5f4226',3);for(const y of[.1,.34])g.box(0,y,.034,.28,.03,.01,P.iron);g.pop();banner(g,0,3.25,0,P.lap,1);g.pop();
  // corte: sala, fucina, pozzo, bersagli, legna
  g.push(1.42,0,-1.1,-Math.PI/2);assito(g,1.2,.7,.56,'#a07a4c');paglia(g,1.2,.7,.56,.5);uscio(g,0,.36,.22,.36);scuro(g,.36,.28,.36);g.pop();
  g.push(1.42,0,.42,-Math.PI/2);for(const x of[-.45,.45])for(const z of[-.26,.26])g.box(x,0,z,.06,z<0?.7:.54,.06,P.tm,3);due(g,[-.58,.76,-.36],[.58,.76,-.36],[.58,.52,.36],[-.58,.52,.36],SCA,3);g.box(-.2,0,-.12,.34,.26,.28,PD,1);g.box(-.2,.26,-.12,.24,.03,.18,'#ff8a3a',10);g.cyl(.2,0,.06,.09,.08,.18,8,'#7d5535',3);g.box(.2,.18,.06,.2,.06,.08,P.iron);g.pop();
  g.push(-1.45,0,.75);g.cyl(0,0,0,.2,.19,.24,12,'#a39a88',1);g.cyl(0,.2,0,.15,.15,.012,12,'#4a7f98');for(const s of[-1,1])g.box(s*.19,.1,0,.04,.62,.04,P.wd2,3);g.gable(0,.7,0,.5,.18,.34,SCA,3,LEG[0],3,'x',.05);g.cyl(0,.52,0,.012,.012,.1,4,'#cbb78a');g.pop();
  for(const s of[0,1]){g.push(-1.5+s*.42,0,1.55,.15);g.seg([0,0,-.08],[0,.62,0],.02,.02,P.wd2,3,4);g.push(0,.44,.03,0,1,1.4);g.cyl(0,0,0,.16,.16,.05,12,'#d9c48f',4);g.cyl(0,.05,0,.11,.11,.006,12,'#b8452f');g.cyl(0,.056,0,.05,.05,.006,10,'#f0e4c0');g.pop();g.pop()}
  logs(g,1.45,1.35,3,1.57);barrel(g,1.0,1.55,1.1);barrel(g,1.2,1.68,1);crate(g,-.95,-1.75,1.2);sack(g,.95,-1.7);pagliaio(g,-1.5,-1.55,.9);banner(g,-2.1,.9,2.1,P.lap,.7);banner(g,2.1,.9,2.1,P.lap,.7)};

// ---- FORTEZZA: presidio di confine in legno, rocca di pietra, forte bastionato con artiglieria
const cannone=(g,x,y,z,r)=>{g.push(x,y,z,r);g.box(0,0,0,.13,.06,.24,P.tm,3);for(const s of[-1,1]){g.push(s*.08,.05,.04,0,1,0,Math.PI/2);g.cyl(0,-.012,0,.055,.055,.024,8,P.wd2,3);g.pop()}g.seg([0,.1,-.1],[0,.14,.22],.042,.03,'#8a6a34',0,8);g.seg([0,.14,.21],[0,.142,.235],.036,.036,'#6f5428',0,8);g.pop()};
MODEL.fortezza=(g,l)=>{const E=1.32;
  if(!l){g.box(0,-.4,0,2.86,.43,2.86,'#8d7550',11);g.box(0,-.02,0,2.5,.05,2.5,'#a48a60',11);palizz(g,-E,-E,E,-E,.72);palizz(g,-E,-E,-E,E,.72);palizz(g,E,-E,E,E,.72);palizz(g,-E,E,-.36,E,.72);palizz(g,.36,E,E,E,.72);for(const[x,z,w,d]of[[0,-1.17,2.4,.2],[-1.17,0,.2,2.4],[1.17,0,.2,2.4]])g.box(x,.38,z,w,.04,d,'#b38656',3);
    for(const s of[-1,1]){g.box(s*.36,-.1,E,.13,1.12,.13,P.tm,3);g.cyl(s*.36,1.02,E,.1,0,.16,4,'#a27a4c',3,0);g.push(s*.3,.02,E,s*.75);g.box(-s*.14,0,0,.28,.64,.045,'#7a5532',3);for(const y of[.14,.46])g.box(-s*.14,y,.028,.26,.045,.014,P.iron);g.pop()}g.box(0,.86,E,.86,.1,.12,P.wd2,3);
    // casamatta con ballatoio sporgente
    g.push(-.18,0,-.32);g.box(0,-.05,0,1.24,.3,1.14,'#a39a88',1);g.box(0,.25,0,1.1,.62,1.0,'#8f6a3e',3);for(let i=0;i<6;i++)for(const s of[-1,1])g.box(-.47+i*.188,.25,s*.505,.026,.62,.02,'#6d4f2e',3);g.box(0,.85,0,1.42,.06,1.32,P.wd2,3);g.box(0,.91,0,1.34,.36,1.24,'#a27c4c',3);for(let i=0;i<5;i++)for(const s of[-1,1]){g.box(-.5+i*.25,1.02,s*.625,.09,.1,.012,'#2b2018');g.box(s*.675,1.02,-.46+i*.23,.012,.1,.09,'#2b2018')}scandole(g,1.34,1.24,1.29,.56);uscio(g,.2,.53,.24,.42);camino(g,-.42,1.2,-.3,.72,.16,'#9a9180');g.pop();
    torreL(g,.86,-.86,1.36,.5);banner(g,.86,2.0,-.86,P.lap,.8);for(let i=0;i<3;i++)barrel(g,.86,.35+i*.22,1);crate(g,-.95,.75,1.2,.02);crate(g,-.9,.98,1,.02);sack(g,-.7,.9);g.push(.45,.02,.55,.4);for(const s of[-1,1])g.seg([s*.16,0,0],[s*.16,.34,0],.016,.016,P.tm,3,4);g.seg([-.2,.3,0],[.2,.3,0],.014,.014,P.tm,3,4);for(let i=0;i<4;i++)g.seg([-.13+i*.085,0,.07],[-.13+i*.085,.52,-.02],.009,.007,P.wd,3,4);g.pop();return}
  const c=l>1?'#c9765a':'#b9ad93',c2=l>1?'#d58a6a':'#c9bda2',H=l>1?.72:.8;g.box(0,-.45,0,2.9,.46,2.9,l>1?'#a59a82':PD,1);g.box(0,-.02,0,2.5,.05,2.5,'#c3b797',12);
  // cortine a scarpa, cordolo e merli
  for(let i=0;i<4;i++){g.push(0,0,0,i*Math.PI/2);if(i===0){for(const s of[-1,1])g.box(s*.72,-.1,1.24,.86,H+.1,.24,c,1);arcoG(g,-.29,.29,.42,H,1.24,.24,c,1)}else g.box(0,-.1,1.24,2.3,H+.1,.24,c,1);if(l>1)g.box(0,-.1,1.33,2.1,.42,.16,c,1,.985);g.box(0,H,1.24,2.3,.05,.32,PS);for(let k=0;k<7;k++)if(!(i===0&&k===3))g.box(-.93+k*.31,H+.05,1.34,.17,.15,.09,c2,1);g.pop()}
  // porta con ponte e stemma
  for(const s of[-1,1])g.box(s*.4,-.1,1.32,.2,H+.42,.3,c2,1);g.box(0,H,1.32,1.0,.3,.3,c2,1);g.box(0,H+.3,1.32,1.08,.05,.38,PS);for(let k=0;k<4;k++)g.box(-.39+k*.26,H+.35,1.44,.15,.14,.08,c2,1);g.box(0,-.02,1.3,.54,.5,.03,'#241912');fan(g,0,.46,1.32,.27,'#241912',0,7);for(let k=0;k<4;k++)g.box(-.18+k*.12,.2,1.325,.016,.5,.012,P.iron);g.box(0,H+.05,1.482,.2,.22,.012,P.lap,9);g.box(0,-.03,1.42,.6,.05,.2,'#a97a4a',3);
  if(l===1){for(const a of[-1,1])for(const b of[-1,1]){towerG(g,a*1.14,b*1.14,.27,1.12,'#c4b89c',1,P.red2)}}
  else for(const a of[-1,1])for(const b of[-1,1]){ // bastioni pentagonali con cannoni e garitta
    g.push(a*1.1,0,b*1.1,Math.atan2(a,b));const R=.5,p=[[-.36,-.26],[-.4,.1],[0,.46],[.4,.1],[.36,-.26]],q=(i,k,y)=>[p[i][0]*k,y,p[i][1]*k];for(let i=0;i<4;i++){g.quad(q(i,1.16,-.3),q(i+1,1.16,-.3),q(i+1,1,H-.04),q(i,1,H-.04),c,1);g.quad(q(i,1.06,H-.04),q(i+1,1.06,H-.04),q(i+1,1.06,H+.02),q(i,1.06,H+.02),PS);g.quad(q(i,1,H+.02),q(i+1,1,H+.02),q(i+1,1,H+.17),q(i,1,H+.17),c2,1);g.quad(q(i+1,.8,H+.02),q(i,.8,H+.02),q(i,.8,H+.17),q(i+1,.8,H+.17),c2,1);g.quad(q(i,1,H+.17),q(i+1,1,H+.17),q(i+1,.8,H+.17),q(i,.8,H+.17),PS)}for(let i=0;i<4;i++)g.tri([0,H+.03,-.2],q(i,.95,H+.03),q(i+1,.95,H+.03),'#c3b797',12);for(const s of[-1,1])cannone(g,s*.17,H+.05,.02,s*.6);g.cyl(0,H+.1,.4,.085,.085,.24,8,c2,1);g.cyl(0,H+.34,.4,.11,0,.14,8,P.red,2,0);g.pop()}
  // mastio al centro
  const w=l>1?.86:.8,h=l>1?1.7:1.42;g.push(-.1,0,-.3);g.box(0,-.05,0,w+.14,.3,w+.14,PD,1,.95);g.box(0,.2,0,w,h-.2,w,c2,1);spigoli(g,w,w,h,PS);g.box(0,h*.55,0,w+.05,.045,w+.05,PS);for(let i=0;i<4;i++){g.push(0,0,0,i*Math.PI/2);for(const x of[-.2,.2]){win(g,x,h*.68,w/2+.004,0,.9);if(i)win(g,x,h*.28,w/2+.004,0,.85)}for(let k=0;k<5;k++)g.box(-w/2+.09+k*(w-.18)/4,h-.12,w/2+.05,.07,.12,.12,PS,0,1);g.pop()}g.box(0,h,0,w+.26,.07,w+.26,PS);g.push(0,h+.07,0);ghib(g,w+.24,w+.24,0,c2,.13);if(l>1){g.box(0,0,0,.44,.5,.44,c2,1);altana(g,0,.5,0,.5,.5,P.red);banner(g,0,1.12,0,P.lap,.8)}else{coppi(g,0,.0,0,w*.8,.26,w*.8,P.red);banner(g,0,.24,0,P.lap,.95)}g.pop();uscio(g,0,w/2+.02,.24,.42);g.pop();
  // corte: caserma, pozzo, polvere e palle
  g.push(.78,0,-.55,-Math.PI/2);g.box(0,0,0,.9,.46,.4,c2,5);coppi(g,0,.46,0,.9,.18,.4,P.red2);uscio(g,0,.2,.17,.32);for(const x of[-.28,.28])win(g,x,.24,.205,0,.8);g.pop();g.cyl(-.78,0,.55,.15,.14,.2,10,PS,1);g.cyl(-.78,.17,.55,.11,.11,.012,10,'#4a7f98');barrel(g,.62,.62,1);barrel(g,.8,.7,1);if(l>1)for(const[x,z,y]of[[.3,.78,0],[.4,.78,0],[.35,.7,0],[.35,.75,.08]])g.ball(x,.05+y,z,.05,.05,.05,'#4a4b52',0,7,5);else crate(g,.42,.72,1.1,.02);for(const s of[-1,1])banner(g,s*.42,H+.35,1.3,P.lap,.6)};
}
