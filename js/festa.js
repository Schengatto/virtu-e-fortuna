'use strict';
// FESTA DEL BORGO: si indice dal castello. Falò, ghirlande, balli in cerchio, sbandieratori e musici finché dura
const FTD=90, ftNo=()=>S.fest>0?'festa':fighting()?'guerra':S.gold<feastC()?'oro':'';
const ftBt=()=>{const n=ftNo();return`<button data-a="feast" ${n?'disabled':''}>${n==='festa'?'Il borgo è in festa, ancora '+Math.ceil(S.fest)+' s':n==='guerra'?'Niente feste durante la battaglia':'Indici una festa, '+feastC()+' monete'}</button>`};
const ftBox=()=>`<h3>Festa del borgo</h3><p>Falò, balli e sbandieratori in piazza. Per ${FTD} secondi le case sono più felici e i cantieri lavorano il 25% più in fretta.</p>${S.fest>0?pc(clamp(S.fest/FTD,0,1),'g'):''}<div class="act">${ftBt()}</div>`;
UI.acts.feast=function(){const n=ftNo(),c=feastC();if(n)return say(n==='festa'?'il borgo sta già festeggiando':n==='guerra'?'prima respingi i nemici':'monete insufficienti');S.gold-=outG('altro',c);S.fest=FTD;S.cheer=S.time+12;FT.c=0;const k=keep();emit('Festa in piazza: più felicità e lavoro per '+FTD+' secondi.','good',k?bcx(k):undefined,k?bcz(k)+3:undefined);sfx('goal');UI.side(1)};
{const C0=UI.compatta;UI.compatta=function(b){const h=C0.call(this,b);return b.t==='castle'&&!b.o&&!b.site&&S.founded&&!S.demo?h.replace('<button data-a="pkx">',ftBt()+'<button data-a="pkx">'):h}}
// ---- addobbi: un cerchio di pali con le bandierine, il falò al centro, tavolate e botti
function ftGeo(r){const g=new Geo(),[L1,L2]=ftLiv(),C=[L1,L2,L1,L2,'#4f7a3a'],n=8;g.cyl(0,-.1,0,.34,.3,.14,10,'#8f8a82',1);for(let i=0;i<7;i++){const a=i*.8976;g.seg([Math.cos(a)*.27,.02,Math.sin(a)*.27],[Math.cos(a+.5)*.05,.52,Math.sin(a+.5)*.05],.04,.032,'#6b4a2e',3,5)}g.cyl(0,.04,0,.17,.0,.5,7,'#ff8a2a',10);g.cyl(.03,.04,.03,.1,.0,.66,6,'#ffc45a',10);
  const p=i=>{const a=(i+.5)/n*6.28319;return[Math.cos(a)*r,1.35,Math.sin(a)*r]};for(let i=0;i<n;i++){const a=p(i),b=p(i+1);g.cyl(a[0],-.15,a[2],.035,.026,1.56,6,'#7a5836',3);g.ball(a[0],1.44,a[2],.05,.05,.05,P.gd,0,7,5);const m=7;let q=null;for(let k=0;k<=m;k++){const t=k/m,c=[lerp(a[0],b[0],t),1.35-Math.sin(t*Math.PI)*.24,lerp(a[2],b[2],t)];if(q){g.seg(q,c,.008,.008,'#4a3626',0,3);const d=[lerp(q[0],c[0],.5),lerp(q[1],c[1],.5),lerp(q[2],c[2],.5)],u=[(c[0]-q[0])*.36,0,(c[2]-q[2])*.36],col=C[(i*m+k)%5],A=[d[0]-u[0],d[1],d[2]-u[2]],B2=[d[0]+u[0],d[1],d[2]+u[2]],D=[d[0],d[1]-.17,d[2]];g.tri(A,B2,D,col);g.tri(B2,A,D,col)}q=c}}
  for(const a of[.4,2.5,4.6]){g.push(Math.cos(a)*r*.86,0,Math.sin(a)*r*.86,-a+1.5708);g.box(0,.2,0,.62,.035,.22,'#a87a4a',3);for(const s of[-1,1]){g.box(s*.25,0,0,.05,.2,.18,'#7a5836',3);g.box(0,.1,s*.2,.56,.03,.08,'#8f6840',3)}for(let i=0;i<4;i++)g.ball(-.22+i*.15,.265,(i%2-.5)*.08,.035,.028,.035,['#c8362b','#d9b04a','#e9cfa0','#6b8f3a'][i],9,6,4);g.pop()}
  for(const a of[1.5,3.6]){g.push(Math.cos(a)*r*.84,0,Math.sin(a)*r*.84,a);for(const s of[-1,1])g.cyl(s*.12,0,0,.1,.1,.24,9,'#8a5c34',3);g.cyl(0,.24,0,.1,.1,.24,9,'#9a6a3e',3);g.pop()}return g}
// un prato libero vicino al castello o al mercato
function ftPosto(){const K=keep();if(!K)return null;const ok=(x,z,r)=>{let h0=9,h1=-9;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i+j*j>(r+.3)**2)continue;const X=x+i,Z=z+j;if(!inb(X,Z))return 0;const k=ix(X,Z);if(W.T[k]!==1||W.occ[k]||W.tree[k]||W.riv[k]||W.road[k])return 0;const h=hAt(X+.5,Z+.5);h0=Math.min(h0,h);h1=Math.max(h1,h)}return h1-h0<.35};
  const C=[K,...S.b.filter(b=>b.t==='market'&&b.grow>=1&&zoneB(b)===zoneB(K))];for(const r of[2,1]){let o=null,m=1e9;for(const c of C){const X=Math.floor(bcx(c)),Z=Math.floor(bcz(c));for(let j=-15;j<=15;j++)for(let i=-15;i<=15;i++){const d=Math.hypot(i,j-1)+(c===K?0:3);if(d<m&&ok(X+i,Z+j,r)){m=d;o=[X+i+.5,Z+j+.5,r]}}}if(o)return o}return null}
const FT={mo:null,at:null,c:0};
function ftVia(){if(FT.mo){G3.sc.remove(FT.mo);FT.mo.geometry.dispose();FT.mo=null}FT.at=null}
// i due colori dello stendardo della città
const ftLiv=()=>{const b=cleanBan(BAN),a=livCol(b);return[a,lonC(a,'#f2ecdd')>150?'#f2ecdd':'#2b2622']};
// sbandieratori, tamburino e liutista con la livrea della città
function ftUM(){const[a,b]=ftLiv(),K='ft'+a.slice(1)+b.slice(1);if(UM[K+'s'])return K;
  UM[K+'s']=g=>man(g,{c:a,arm:b,leg:b,hose:[a,b],h:'cap',hc:a,trim:b,hair:'#4b3020'});
  UM[K+'t']=g=>{man(g,{c:b,arm:a,leg:a,hose:[b,a],h:'cap',hc:a,trim:a,hair:'#3a2618'});g.push(.02,.19,.13,0,1,.5);g.cyl(0,-.06,0,.085,.085,.12,10,a,9);for(const y of[-.065,.05])g.cyl(0,y,0,.09,.09,.018,10,'#8a5c34',9);g.cyl(0,.062,0,.082,.082,.008,10,'#efe3c8',9);g.pop();g.seg([.13,.27,.08],[.05,.27,.17],.008,.006,'#8a5c34',9,4);g.seg([-.13,.27,.08],[-.02,.27,.18],.008,.006,'#8a5c34',9,4)};
  UM[K+'l']=g=>{man(g,{c:'#6b3550',arm:'#d9c08a',leg:'#4a3a2c',h:'cap',hc:'#6b3550',hair:'#4b3020'});g.push(.02,.25,.1,0,1,0,.95);g.ball(0,-.03,0,.062,.085,.04,'#b5793c',9,9,6);g.ell(0,-.03,.036,.014,.004,.014,.004,.004,7,'#2a1c12',9);g.box(0,.04,.012,.022,.17,.016,'#5a3a22',9);g.box(0,.2,-.006,.026,.05,.014,'#5a3a22',9,1);g.pop()};
  // la bandiera: asta corta con il contrappeso e un drappo quadrato a onde, inquartato
  UM[K+'b']=g=>{g.seg([0,-.22,0],[0,.46,0],.009,.008,'#6b4a2e',9,5);g.ball(0,-.23,0,.02,.02,.02,P.gd,9,6,4);g.ball(0,.47,0,.016,.024,.016,P.gd,9,6,4);const n=6,w=.46,h=.42,z=(u)=>Math.sin(u*7)*.035*Math.min(1,u*3);for(let i=0;i<n;i++)for(let j=0;j<2;j++){const u=i/n,v=(i+1)/n,y0=.03+j*h/2,y1=y0+h/2,c=(i<n/2)===!j?a:b,A=[u*w,y0-u*.03,z(u)],B2=[v*w,y0-v*.03,z(v)],C=[v*w,y1-v*.03,z(v)],D=[u*w,y1-u*.03,z(u)];g.quad(A,B2,C,D,c,9);g.quad(B2,A,D,C,c,9)}};
  return K}
function ftDraw(dt,T){if(!PLAY||!S||S.demo)return;if(FT.s!==S){ftVia();FT.s=S}const on=S.fest>0&&S.founded;if(!on||fighting()){if(FT.mo)ftVia();return}
  {if(FT.mo){const[x,z,r]=FT.at;if(W.occ[ix(Math.floor(x),Math.floor(z))])ftVia()}
    if(!FT.mo&&(FT.c=(FT.c||0)-dt)<=0){FT.c=4;const q=ftPosto();if(q){FT.at=q;FT.R=q[2]>1?1.95:1.3;FT.mo=new THREE.Mesh(ftGeo(FT.R).build(),mat3);FT.mo.castShadow=FT.mo.receiveShadow=true;FT.mo.position.set(q[0],hAt(q[0],q[1]),q[1]);G3.sc.add(FT.mo)}}
    const A=FT.at,K=keep();
    if(A&&vicino(A[0],A[1],48)){const[x,z]=A,y=hAt(x,z),n=FT.R>1.5?12:7,w=T*.55;
      // due cerchi che girano in versi opposti, a passo di danza
      for(let i=0;i<n;i++){const a=i/n*6.283+w,r=FT.R*.56,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,h=Math.abs(Math.sin(T*5+i))*.07;putU('f'+(i%3+1)+(i%2),X,hAt(X,Z)+.03+h,Z,-a+Math.sin(T*2.5+i)*.7,T*8+i,SPD?.9:0,-.9-.4*Math.sin(T*5+i),.95)}
      for(let i=0;i<8;i++){const a=i/8*6.283-.35,r=FT.R*1.22,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;if(W.occ[ix(Math.floor(X),Math.floor(Z))])continue;putU('f'+(i%3+1)+((i+1)%2),X,hAt(X,Z)+.03+(SPD?Math.abs(Math.sin(T*4+i*1.7))*.04:0),Z,-a-Math.PI/2,0,0,-.8-.5*Math.abs(Math.sin(T*6+i)),.95)}
      if(SPD&&Math.random()<dt*14)puff(x+(Math.random()-.5)*.25,y+.35+Math.random()*.2,z+(Math.random()-.5)*.25,1,1);if(SPD&&Math.random()<dt*3)puff(x,y+.8,z,0,.8);
      // gli sbandieratori: la bandiera rotea in mano, poi vola in alto e torna a chi l'ha lanciata
      const q=ftUM(),m=FT.R>1.5?3:2,tt=SPD?T:0;const An=[];for(let k=0;k<16;k++){const a=k/16*6.283+.9,X=Math.floor(x+Math.cos(a)*FT.R*1.45),Z=Math.floor(z+Math.sin(a)*FT.R*1.45);if(inb(X,Z)&&W.T[ix(X,Z)]===1&&!W.occ[ix(X,Z)]&&!W.tree[ix(X,Z)])An.push(a)}for(let i=0;i<Math.min(m,An.length);i++){const a=An[Math.floor((i+.5)*An.length/m)%An.length],r=FT.R*1.45,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,f=(tt*.34+i/m)%1,v=f>.55?(f-.55)/.45:0,al=v?Math.sin(v*Math.PI)*1.25:0,Y=hAt(X,Z)+.03,ry=-a-Math.PI/2;
        putU(q+'s',X,Y,Z,ry,0,0,v?-2.4:-1.5-.5*Math.sin(f*34),.98);const gi=v?v*12.566:Math.sin(f*17)*1.1;putU(q+'b',X+Math.cos(ry)*-.1,Y+(v?.5:.36)+al,Z+Math.sin(ry)*.1,ry+(v?0:f*11),0,0,0,1,0,[0,0,0,0,0,0,0,0,gi])}
      for(const[k,a]of[['t',2.15],['l',2.45]]){const X=x+Math.cos(a)*FT.R*1.25,Z=z+Math.sin(a)*FT.R*1.25;if(W.occ[ix(Math.floor(X),Math.floor(Z))])continue;putU(q+k,X,hAt(X,Z)+.03+(SPD?Math.abs(Math.sin(T*4.2))*.015:0),Z,-a-Math.PI/2,0,0,k==='t'?-.5-.3*Math.abs(Math.sin(T*8.4)):-.6,.97)}
      // il tamburo batte il passo della danza
      const bt=Math.floor(T*3.2);if(SPD&&bt!==FT.bt){FT.bt=bt;const k=bt%8;if(k!==3&&k!==7)sfx('tamburo',x,z,k%4?.55:1)}}}}
{const D0=drawGuerra;drawGuerra=function(dt,T){D0(dt,T);ftDraw(dt,T)};const C0=clearFx;clearFx=function(){C0();ftVia()};
 const L0=gloLoad;gloLoad=function(d){L0(d);S.fest=clamp(+d.fe||0,0,120)}}
// tamburo di piazza: pelle tesa, cassa di legno e cordiera
SUO.R.tamburo=()=>{const q=SUO.sr,n=Math.floor(q*.42),o=new Float32Array(n),f0=104+Math.random()*10;let p=0,l=0;for(let i=0;i<n;i++){const t=i/q,r=Math.random()*2-1;p+=6.28319*f0*(1+.55*Math.exp(-t*38))/q;l+=(r-l)*.3;o[i]=Math.sin(p)*Math.exp(-t*13)+l*.55*Math.exp(-t*34)+(r-l)*.14*Math.exp(-t*20)}return o};
SUO.GA.tamburo=.26;SUO.VAR.tamburo=3;
