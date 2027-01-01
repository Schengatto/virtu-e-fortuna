// Modelli rifatti: mercato di paese, cava d'argilla a gradoni, granaio. E i cantieri: un edificio non finito non deve sembrare finito.
{const doppio=(g,a,b,c,d,col,m)=>{g.quad(a,b,c,d,col,m);g.quad(d,c,b,a,col,m)};
// banco con tenda a festoni; f disegna la merce sul piano
const banco=(g,x,z,r,c,f,w=.84)=>{g.push(x,0,z,r);for(const a of[-1,1]){g.box(a*w/2,0,.2,.045,.62,.045,P.wd2,3);g.box(a*w/2,0,-.22,.045,.8,.045,P.wd2,3)}g.box(0,.24,.06,w+.04,.045,.4,P.wd,3);g.box(0,.06,.24,w,.19,.02,'#8a6a44',3);for(let i=0;i<4;i++)g.box(-w*.375+i*w*.25,.06,.252,.012,.19,.01,'#5e4429',3);
  const n=6,c2='#efe3c6';for(let i=0;i<n;i++){const a=-w/2-.05+(w+.1)*i/n,b=a+(w+.1)/n,k=i%2?c2:c,m=(a+b)/2;doppio(g,[a,.64,.34],[b,.64,.34],[b,.84,-.26],[a,.84,-.26],k,9);doppio(g,[a,.57,.35],[b,.57,.35],[b,.64,.34],[a,.64,.34],k,9);g.tri([a,.57,.35],[m,.51,.355],[b,.57,.35],k,9);g.tri([b,.57,.35],[m,.51,.355],[a,.57,.35],k,9)}f(g,w);g.pop()};
const frutta=(g,w)=>{const c=['#c8402b','#e0912f','#7d9a3a','#7a3f6a'];for(let i=0;i<4;i++){const x=-w*.36+i*w*.24;g.push(x,.3,.08,0,1,.32);g.box(0,0,0,w*.21,.05,.3,'#a9844f',3);for(let a=0;a<3;a++)for(let b=0;b<4;b++)g.blob(-.05+a*.05,.07,-.1+b*.066,.032,.032,.034,c[i]);g.pop()}};
const stoffe=(g,w)=>{const c=['#a5402c','#2f5a86','#c99a35','#5c7a45','#7a3a5e'];for(let i=0;i<5;i++)g.seg([-w*.4+i*w*.2,.33+(i%2)*.02,-.08],[-w*.4+i*w*.2,.33+(i%2)*.02,.22],.055,.055,c[i],9,8);for(let i=0;i<2;i++)g.box(-w*.2+i*w*.42,.46,-.2,.2,.32,.02,c[i*2+1],9)};
const formaggi=(g,w)=>{for(let i=0;i<3;i++){g.cyl(-w*.33+i*.17,.285,.08,.075,.075,.06,10,i%2?'#e9c565':'#d9a944');if(i<2)g.cyl(-w*.33+i*.17,.345,.08,.07,.07,.055,10,'#e2b852')}for(let i=0;i<3;i++){const x=.08+i*.12;g.cyl(x,.6,-.02,.006,.006,.1,4,P.dk);g.blob(x,.53,-.02,.035,.085,.035,'#8d3f2c')}g.box(w*.27,.285,.1,.18,.03,.2,'#c69657',3);g.blob(w*.27,.335,.1,.07,.03,.045,'#d99a55')};
const cesta=(g,x,z,c,s=1)=>{g.push(x,0,z,0,s);g.cyl(0,0,0,.09,.12,.13,9,'#a8854e',4);for(let i=0;i<5;i++)g.blob(Math.cos(i*1.26)*.05,.145,Math.sin(i*1.26)*.05,.04,.04,.04,c);g.pop()};
const M0=MODEL.market;MODEL.market=(g,l,v)=>{if(l)return M0(g,l,v);
  // piazzetta in terra battuta con lastre consumate attorno al pozzo
  g.box(0,-.3,0,2.86,.32,2.86,'#b08e60',11);for(let i=0;i<46;i++){const a=i*2.399,r=.2+.17*Math.sqrt(i)*1.02;if(r>1.3)continue;g.push(Math.cos(a)*r,.015,Math.sin(a)*r,a*3);g.box(0,0,0,.2+.08*hsh(i,1),.022,.17+.07*hsh(i,2),['#a79d8a','#b8ae9a','#968c7b'][i%3],1);g.pop()}
  // croce di mercato su gradini, con i nastri tesi agli angoli
  g.cyl(0,.02,0,.42,.4,.1,8,'#b3a992',1);g.cyl(0,.12,0,.28,.26,.1,8,'#c2b8a1',1);g.cyl(0,.22,0,.07,.05,.98,8,'#cfc5ae',1);g.cyl(0,1.18,0,.05,.1,.08,8,'#c2b8a1',1);g.ball(0,1.33,0,.07,.07,.07,P.gd,0,8,6);
  const col=[P.lap,'#b8452f','#d9a83a'];for(const[x,z]of[[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]]){g.cyl(x,0,z,.035,.03,1.02,6,P.wd2,3);g.ball(x,1.05,z,.045,.045,.045,'#b8452f',0,6,5);let p=[0,1.16,0];for(let i=1;i<=7;i++){const t=i/7,q=[x*t,1.16-.16*t-.3*Math.sin(t*Math.PI)*.6,z*t];g.seg(p,q,.007,.007,'#6b5a42',0,3);const m=[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],a=[p[0]*.35+q[0]*.65,m[1],p[2]*.35+q[2]*.65],b=[p[0]*.65+q[0]*.35,m[1],p[2]*.65+q[2]*.35],d=[m[0],m[1]-.12,m[2]];g.tri(a,b,d,col[i%3],9);g.tri(b,a,d,col[i%3],9);p=q}}
  banco(g,-.88,-.72,.62,'#b8452f',frutta);banco(g,.84,-.78,-.6,'#2f5a86',stoffe);banco(g,-.9,.7,2.35,'#c08a2c',formaggi);
  // vasaio col telo per terra
  g.push(.86,.02,.62,-.7);g.box(0,0,0,.78,.015,.52,'#b9a57e',9);for(let i=0;i<7;i++){const x=-.28+(i%4)*.19,z=-.12+(i>3)*.24,k=.8+.4*hsh(i,5);g.cyl(x,.015,z,.045*k,.075*k,.08*k,8,i%2?'#b5613c':'#9a4d30');g.cyl(x,.015+.08*k,z,.075*k,.035*k,.06*k,8,i%2?'#b5613c':'#9a4d30');g.cyl(x,.015+.14*k,z,.045*k,.045*k,.015,8,'#7d3c25')}g.pop();
  // carretto col fieno, ceste, sacchi, botti e galline
  g.push(.05,0,1.06,1.35,.8);g.box(0,.2,0,.34,.05,.62,P.wd,3);for(const s of[-1,1]){g.box(s*.17,.25,0,.025,.1,.62,P.wd2,3);g.push(s*.22,.17,.05,0,1,0,Math.PI/2);g.cyl(0,-.02,0,.17,.17,.035,12,P.wd2,3);g.cyl(0,-.025,0,.05,.05,.045,8,P.tm,3);g.pop();g.seg([s*.13,.22,-.3],[s*.13,.12,-.72],.016,.016,P.wd2,3,4)}g.blob(0,.36,.02,.19,.16,.3,'#cfa94e',4);g.pop();
  cesta(g,-.42,-1.12,'#7d9a3a');cesta(g,-.22,-1.18,'#c8402b',.9);cesta(g,-1.24,.12,'#e0912f');sack(g,.36,-1.16);sack(g,.5,-1.08);barrel(g,1.24,-.12,1);barrel(g,1.22,.12,.9);crate(g,-1.18,-.12,.9);pollo(g,-.42,.52,.8);pollo(g,.36,.36,2.6,'#c98a55');pollo(g,-.3,.68,3.9,'#8a5a3a')};
const C0=MODEL.claypit;MODEL.claypit=(g,l,v)=>{if(l)return C0(g,l,v);
  // scavo a gradoni: tre strati di terra attorno al fondo umido, aperto sul davanti
  const n=26,a0=2.35,a1=a0+4.72,ang=i=>a0+(a1-a0)*i/n,cx=.18,cz=-.12,k=(i,s)=>1+.09*(hsh(i,s)-.5),fine=i=>Math.min(1,Math.min(i,n-i)/4),pt=(i,r,y)=>[clamp(cx+Math.cos(ang(i))*r,-1.42,1.42),y,clamp(cz+Math.sin(ang(i))*r,-1.42,1.42)];
  g.box(0,-.3,0,2.8,.32,2.8,'#9b5f3a',11);
  const T=[[.6,.0,.64,.2,'#7a3f27'],[.86,.2,.9,.42,'#9c5534'],[1.12,.42,1.15,.6,'#b9744a']];
  for(let i=0;i<n;i++){const f0=fine(i),f1=fine(i+1);T.forEach(([r0,y0,r1,y1,c],t)=>{const A=pt(i,r0*k(i,t),y0*f0),B=pt(i+1,r0*k(i+1,t),y0*f1),C=pt(i+1,r1*k(i+1,t),y1*f1),D=pt(i,r1*k(i,t),y1*f0);doppio(g,A,B,C,D,(i+t)%3?c:t<2?'#8c4a2d':'#c5835a',5);
      const r2=t<2?T[t+1][0]:1.3,E=pt(i,r2*k(i,t<2?t+1:t),y1*f0),F=pt(i+1,r2*k(i+1,t<2?t+1:t),y1*f1);doppio(g,D,C,F,E,t<2?'#b06a41':'#8f9a4e',t<2?5:0);if(t===2){const G=pt(i,1.62,-.05),H=pt(i+1,1.62,-.05);doppio(g,E,F,H,G,(i%3)?'#8a6a3e':'#7f8a45',5)}})}
  g.cyl(cx,.02,cz,.62,.6,.012,14,'#6f3b25',5);g.cyl(cx+.12,.034,cz-.1,.33,.33,.008,13,'#6d8a8c');g.cyl(cx+.12,.036,cz-.1,.22,.25,.009,11,'#86a3a2');
  // passerella, scala, capra di pali con il secchio
  g.push(-.02,.05,.74,.12,1,-.05);g.box(0,0,0,.3,.03,.9,P.wd,3);for(let i=0;i<5;i++)g.box(0,.03,-.36+i*.18,.3,.015,.03,P.wd2,3);g.pop();
  for(const s of[-.06,.06])g.seg([.98+s,.02,.12],[1.24+s,.72,.02],.014,.014,P.wd2,3,4);for(let i=0;i<5;i++)g.seg([.98+.05*i-.06,.12+i*.13,.105-.02*i],[.98+.05*i+.06,.12+i*.13,.105-.02*i],.01,.01,P.wd,3,4);
  const top=[.3,1.32,-.2];for(const p of[[-.28,.2,-.72],[.95,.42,-.62],[.42,.02,.5]])g.seg(p,top,.032,.026,P.wd2,3,6);g.seg(top,[.3,.5,-.2],.008,.008,'#cbb78a',0,3);g.cyl(.3,.32,-.2,.085,.11,.15,9,P.wd,3);g.blob(.3,.48,-.2,.09,.05,.09,'#b8683d',5);
  // mucchi d'argilla, carriola e mattoni crudi ad asciugare sotto la tettoia
  for(let i=0;i<7;i++)g.blob(.72+(i%3)*.17,.09+(i>4)*.13,1.05+(i%2)*.15,.13,.11,.12,['#c07a4d','#b0643c','#cc8a5c'][i%3],5,i);
  g.push(.36,0,1.14,-.6);g.box(0,.13,0,.24,.11,.3,P.wd,3,1.2);g.blob(0,.25,0,.1,.07,.13,'#c07a4d',5);g.push(0,.08,.24,0,1,0,Math.PI/2);g.cyl(0,-.02,0,.08,.08,.04,10,P.wd2,3);g.pop();for(const s of[-1,1])g.seg([s*.11,.16,-.1],[s*.13,.2,-.42],.014,.014,P.wd2,3,4);g.pop();
  g.push(-.98,0,.86,0);for(const x of[-.36,.36])for(const z of[-.38,.38])g.box(x,0,z,.05,z<0?.72:.56,.05,P.wd2,3);for(let q=0;q<2;q++){g.box(0,.12+q*.2,0,.72,.022,.7,P.wd,3);for(let i=0;i<4;i++)for(let j=0;j<4;j++)g.box(-.26+i*.17,.142+q*.2,-.25+j*.17,.12,.06,.09,(i+j+q)%3?'#b8734a':'#c98d63')}g.push(0,.62,0,0,1,.21);g.box(0,0,0,.92,.07,.98,PAG,4);g.box(0,.05,-.02,.86,.05,.9,PAG2,4);g.pop();g.pop();
  g.seg([-.55,0,1.2],[-.5,.42,1.12],.013,.013,P.wd2,3,4);g.box(-.555,-.02,1.205,.09,.13,.02,P.iron)};
// granaio: sollevato da terra perché umidità e topi non arrivino al grano
MODEL.granaio=(g,l)=>{const covone=(x,z,s=1)=>{g.push(x,0,z,0,s);g.cyl(0,0,0,.09,.05,.16,8,'#d1a945',4,0);g.cyl(0,.16,0,.05,.13,.17,8,'#e0bd5c',4);g.cyl(0,.14,0,.056,.056,.03,8,'#8d6a30');g.pop()};
  g.box(0,-.28,0,1.84,.3,1.84,l?'#b9ad96':'#a98a5b',l?12:11);
  if(!l){for(const x of[-.56,0,.56])for(const z of[-.52,.2]){g.cyl(x,0,z,.09,.06,.2,7,'#a39b8b',1);g.cyl(x,.2,z,.13,.11,.05,9,'#b7af9f',1)}
    g.push(0,.25,-.16);g.box(0,0,0,1.42,.06,1.04,P.wd2,3);assito(g,1.3,.92,.68);for(let i=0;i<9;i++)g.box(-.58+i*.145,.05,.465,.012,.6,.012,'#5b432c',3);for(let i=0;i<6;i++)for(const s of[-1,1])g.box(s*.655,.05,-.36+i*.145,.012,.6,.012,'#5b432c',3);
    g.box(0,.05,.47,.36,.5,.03,P.tm,3);g.box(0,.07,.485,.3,.45,.02,'#a8793f',3);g.seg([-.14,.09,.5],[.14,.5,.5],.014,.014,P.tm,3,4);for(const s of[-1,1])scuro(g,s*.42,.42,.465);paglia(g,1.3,.92,.68,.62);g.pop();
    g.push(0,.13,.66,0,1,.62);for(const s of[-.12,.12])g.box(s,-.03,0,.03,.03,.62,P.wd2,3);for(let i=0;i<6;i++)g.box(0,0,-.26+i*.105,.26,.02,.05,P.wd,3);g.pop();
    covone(-.72,.62);covone(-.54,.74,.9);covone(-.74,.82,.85);sack(g,.5,.66);sack(g,.68,.6);sack(g,.6,.8);g.box(.56,.0,.5,.02,.02,.02,P.wd);return}
  const w=1.42,d=1.08,fl=l>1?2:1,h0=.5,h=fl*.62,c=l>1?'#c9765a':'#dcc08e',y=h0;
  // portico terreno aperto per scaricare i carri
  g.box(0,0,-.5,w,h0,.5,c,l>1?1:5);for(const x of[-w/2+.08,-w/6,w/6,w/2-.08])g.box(x,0,.3,.15,h0*.62,.15,PS,1);const b=(w-.16)/3;for(let i=0;i<3;i++)arcoG(g,-w/2+.08+b*i+.075,-w/2+.08+b*(i+1)-.075,h0*.6,h0,.3,.15,c,l>1?1:5);for(const s of[-1,1]){g.box(s*(w/2-.07),0,-.1,.14,h0,.1,c,1);g.box(s*(w/2-.05),h0*.62,0,.1,h0*.38,.6,c,1)}g.box(0,.0,-.24,w-.2,h0-.04,.02,'#2b2018');
  g.push(0,y,-.16);g.box(0,-.03,0,w+.07,.06,d+.07,PS,1);g.box(0,.03,0,w,h,d,c,l>1?1:5);spigoli(g,w,d,h);
  for(let f=0;f<fl;f++)for(let i=0;i<5;i++){const x=-w*.38+i*w*.19;if(f===fl-1&&i===2)continue;for(const s of[1,-1]){g.box(x,.2+f*.62,s*(d/2+.004),.07,.26,.02,'#2b2018');g.box(x,.18+f*.62,s*(d/2+.012),.11,.03,.03,PS)}}for(let f=0;f<fl;f++)for(let i=0;i<3;i++)for(const s of[-1,1])g.box(s*(w/2+.004),.2+f*.62,-.3+i*.3,.02,.26,.07,'#2b2018');if(fl>1)g.box(0,.63,0,w+.05,.05,d+.05,PS,1);
  // portello del sollevatore con trave, corda e sacco
  const yp=(fl-1)*.62+.12;g.box(0,yp,d/2+.01,.3,.42,.03,P.tm,3);g.box(0,yp+.02,d/2+.022,.24,.37,.02,'#8a5a2c',3);g.box(0,h-.02,d/2+.16,.06,.07,.42,P.tm,3);g.seg([0,h-.02,d/2+.32],[0,yp-.1,d/2+.32],.009,.009,'#cbb78a',0,3);g.blob(0,yp-.2,d/2+.32,.085,.11,.075,'#d9c394',9);
  coppi(g,0,h+.03,0,w,.36,d,P.red);if(l>1)altana(g,0,h+.3,0,.36,.36,P.red);g.pop();
  if(l>1)banner(g,-w/2,y+h*.5,.42,P.lap,.8);covone(-.76,.62,.95);covone(-.6,.78,.85);sack(g,.5,.62);sack(g,.68,.66);sack(g,.58,.8);barrel(g,.8,.42,.9)};
}
// ---- cantieri. A lavori non iniziati si vede solo il terreno picchettato; poi ponteggi, e l'edificio che sale una fila alla volta
const cantG={},faseDi=b=>b.grow>=1||b.site?.up?-1:b.site&&!b.site.smo&&!(b.site.work>0)?0:1+Math.min(2,Math.floor(b.grow*3));
const picchetti=(g,w,h,m)=>{g.box(0,-.27,0,w-.08,.3,h-.08,'#8b6a44',11);for(let i=0;i<w*h*3;i++)g.blob((hsh(i,3)-.5)*(w-.4),.03,(hsh(i,4)-.5)*(h-.4),.09,.03,.07,i%2?'#7a5b38':'#a07d52',5);const x=w/2-.08,z=h/2-.08,A=[[-x,-z],[x,-z],[x,z],[-x,z]];A.forEach(([a,b],i)=>{g.box(a,-.1,b,.06,.52,.06,'#c69657',3);g.box(a,.34,b,.065,.08,.065,'#c23a24');const[c,d]=A[(i+1)%4];g.seg([a,.3,b],[c,.3,d],.012,.012,'#f1e6c8',0,3);for(let k=1;k<3;k++){const X=lerp(a,c,k/3),Z=lerp(b,d,k/3);g.tri([X-.04*(a!==c),.3,Z-.04*(b!==d)],[X+.04*(a!==c),.3,Z+.04*(b!==d)],[X,.18,Z],'#c23a24',9);g.tri([X+.04*(a!==c),.3,Z+.04*(b!==d)],[X-.04*(a!==c),.3,Z-.04*(b!==d)],[X,.18,Z],'#c23a24',9)}});
  if(m&&w*h>1){const s=Math.min(1,w/2.4);g.push(-w*.22,.03,h*.18,.3,s);for(let i=0;i<6;i++)g.box((i%2)*.03,Math.floor(i/2)*.06,(i%2)*.16-.08,.8,.05,.14,i%2?'#d9ae72':'#c69657',3);g.pop();g.push(w*.24,.03,-h*.16,-.4,s);for(let i=0;i<5;i++)g.box(-.2+(i%3)*.2+(i>2)*.1,(i>2)*.15,0,.18,.14,.2,i%2?'#b9b2a4':'#a39c8e',1);g.pop();
    // cartello con il martello
    g.push(w*.2,0,h/2-.3,-.15);g.box(0,-.1,0,.06,.75,.06,P.wd2,3);g.box(0,.42,.04,.44,.34,.04,'#e7d6a8',3);g.push(0,.59,.07,0,1,0,.75);g.box(0,-.13,0,.035,.24,.02,'#7a5532');g.box(0,.08,0,.15,.07,.03,'#5b636b');g.pop();g.pop()}};
const ponteggi=(g,w,h,H)=>{const L=[];for(let y=.55;y<H;y+=.62)L.push(y);const nx=Math.max(1,Math.round(w)),nz=Math.max(1,Math.round(h)),x=w/2+.02,z=h/2+.02;for(let i=0;i<=nx;i++)for(const s of[-1,1])g.cyl(-x+2*x*i/nx,-.2,s*z,.032,.028,H+.45,5,P.wd,3);for(let i=1;i<nz;i++)for(const s of[-1,1])g.cyl(s*x,-.2,-z+2*z*i/nz,.032,.028,H+.45,5,P.wd,3);
  L.forEach((y,k)=>{for(const s of[-1,1]){g.box(0,y,s*z,w+.18,.035,.17,k%2?'#c69657':'#d9ae72',3);g.box(s*x,y,0,.17,.035,h+.18,'#c69657',3);g.box(0,y+.24,s*(z+.05),w+.12,.025,.025,P.wd2,3)}g.seg([-x,y-.5,z+.06],[-x+Math.min(1,w*.6),y,z+.06],.016,.016,P.wd2,3,4)});for(const s of[-.07,.07])g.seg([x*.5+s,0,z+.32],[x*.5+s,L[L.length-1]+.12,z+.08],.015,.015,P.wd2,3,4);for(let y=.12;y<L[L.length-1];y+=.14){const t=y/(L[L.length-1]+.12);g.seg([x*.5-.07,y,z+.32-.24*t],[x*.5+.07,y,z+.32-.24*t],.01,.01,P.wd,3,4)}};
// triangoli ordinati dal basso in alto: mostrandone una parte l'edificio cresce per davvero, non si schiaccia
const ordGeo=q=>{if(q.ord)return q.ord;const p=q.attributes.position.array,ix_=q.index?q.index.array:null,n=(ix_?ix_.length:p.length/3)/3,V=(t,j)=>ix_?ix_[t*3+j]:t*3+j,Y=new Float32Array(n);for(let t=0;t<n;t++)Y[t]=p[V(t,0)*3+1]+p[V(t,1)*3+1]+p[V(t,2)*3+1];const o=[...Array(n).keys()].sort((a,b)=>Y[a]-Y[b]),I=new Uint32Array(n*3);o.forEach((t,i)=>{for(let j=0;j<3;j++)I[i*3+j]=V(t,j)});return q.ord={idx:new THREE.BufferAttribute(I,1),n,y:o.map(t=>Y[t]/3)}};
function parziale(b){const q=bgeo(b.t,b.l,b.v,b.o),o=ordGeo(q);if(!b.pz||b.pz.q!==q){const G=new THREE.BufferGeometry();for(const k in q.attributes)G.setAttribute(k,q.attributes[k]);G.setIndex(o.idx);G.boundingSphere=q.boundingSphere;if(!q.boundingSphere){q.computeBoundingSphere();G.boundingSphere=q.boundingSphere}b.pz={q,G}}
  const top=o.y[o.n-1],lim=Math.max(.12,.05+top*b.grow);let a=0,z=o.n;while(a<z){const m=(a+z)>>1;o.y[m]<=lim?a=m+1:z=m}b.pz.G.setDrawRange(0,a*3);if(b.m.geometry!==b.pz.G)b.m.geometry=b.pz.G}
const altezza=b=>{const q=bgeo(b.t,b.l,b.v,b.o);if(!q.boundingBox)q.computeBoundingBox();return q.boundingBox.max.y};
// aggiorna l'aspetto di un cantiere: chiamata a ogni fotogramma, lavora solo quando la fase cambia
function cantVista(b){const li=b.t==='wall'||b.t==='gate',f=faseDi(b);if(li){if(b.fas!==f){b.fas=f;G3.wd=1}return}if(!b.m)return;
  const k=f<0?(b.site?'s':''):f?'p':'v';if(k==='p')parziale(b);if(b.ck===k&&b.cm===b.m)return;b.ck=k;b.cm=b.m;if(b.sc){G3.sc.remove(b.sc);b.sc=null}
  if(f<0&&b.pz){b.m.geometry=bgeo(b.t,b.l,b.v,b.o);b.pz.G.dispose();b.pz=null}b.m.visible=k!=='v';for(const c of b.m.children)c.visible=f<0;if(b.sail)b.sail.visible=f<0;if(!k)return;
  const w=bw(b),h=bd(b),H=clamp(altezza(b),.9,b.t==='castle'?3.2:2.4),K=w+'_'+h+'_'+k+(k==='v'?'':Math.round(H*3)),q=cantG[K]||(cantG[K]=(()=>{const g=new Geo();if(k!=='s')picchetti(g,w,h,k==='v');if(k!=='v')ponteggi(g,w,h,k==='s'?Math.min(H,1.6):H);return g.build()})());
  b.sc=new THREE.Mesh(q,mat3);b.sc.position.set(bcx(b),b.y,bcz(b));b.sc.castShadow=b.sc.receiveShadow=true;G3.sc.add(b.sc)}
// tratto di mura non finito: m = lati collegati, come in wallPiece
function muroCant(g,l,m,gate,f){const D=[[1,0],[0,1],[-1,0],[0,-1]],leg=!l,c=['#a57a48','#b7b0a2','#b9694f','#cfc6b2'][l]||'#b7b0a2';g.box(0,-.25,0,.62,.28,.62,'#8b6a44',11);
  if(!f){for(const[x,z]of[[-.3,-.3],[.3,.3],[-.3,.3],[.3,-.3]]){g.box(x,-.05,z,.05,.44,.05,'#c69657',3);g.box(x,.32,z,.055,.07,.055,'#c23a24')}D.forEach(([a,b],i)=>{if(!(m>>i&1))return;g.box(a*.4,-.25,b*.4,a?.22:.62,.275,b?.22:.62,'#8b6a44',11);for(const s of[-.3,.3])g.seg([b*s,.28,a*s],[a*.5+b*s,.28,b*.5+a*s],.011,.011,'#f1e6c8',0,3)});g.seg([-.3,.28,-.3],[-.3,.28,.3],.011,.011,'#f1e6c8',0,3);for(let i=0;i<3;i++)leg?g.seg([-.2,.05+(i===2)*.08,-.06+(i%2)*.11],[.22,.05+(i===2)*.08,-.06+(i%2)*.11],.045,.04,c,3,6):g.box(-.12+(i%2)*.2,(i===2)*.12,.02,.17,.11,.2,c,1);return}
  const h=[0,.16,.36,.58][f],blocco=(x,z,w,d)=>{if(leg){const n=Math.round(Math.max(w,d)/.13);for(let i=0;i<n;i++){const t=(i+.5)/n-.5;if(hsh(i+Math.round(x*7),f)>.3+f*.22)continue;g.cyl(x+(w>=d?t*w:0),-.05,z+(d>w?t*d:0),.055,.045,.3+h*.8,5,c,3)}}else{g.box(x,-.05,z,w,h+.05,d,c,1);g.box(x+(hsh(f,x*9)-.5)*w*.4,h,z,w*.45,.1,d*.8,c,1)}};
  if(gate)for(const s of[-1,1])m&5?blocco(0,s*.32,.3,.2):blocco(s*.32,0,.2,.3);else blocco(0,0,.34,.34);D.forEach(([a,b],i)=>{if(m>>i&1&&!gate)blocco(a*.33,b*.33,a?.34:.3,b?.34:.3)});
  const ax=(m&5)?1:0;for(const s of[-1,1]){const o=s*.34;for(const t of[-.42,.42])g.cyl(ax?t:o,-.1,ax?o:t,.026,.022,1.12,5,P.wd,3);g.box(ax?0:o,.56,ax?o:0,ax?1:.15,.03,ax?.15:1,'#d9ae72',3);g.box(ax?0:o,.86,ax?o:0,ax?1:.025,.025,ax?.025:1,P.wd2,3)}}
