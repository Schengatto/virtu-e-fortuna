// Alberi, giacimenti e strade: forme e materiali
const fusto=k=>k!==3&&k!==7,NK=8; // 0 quercia 1 abete 2 betulla 3 erba 4 pino marittimo 5 cipresso 6 faggio 7 cespuglio
const sfC=new Map(),sfuma=(a,b,t)=>{const q=Math.round(clamp(t,0,1)*9),k=a+b+q;let v=sfC.get(k);if(!v)sfC.set(k,v='#'+new THREE.Color(a).lerp(new THREE.Color(b),q/9).getHexString());return v};
// massa di foglie: bugnata, scura sotto e chiara dove prende luce
const chioma=(g,x,y,z,rx,ry,rz,a,b,m=8,sd=1,n=8,k=5,ir=.26)=>{if(g.lo){if((g.nc=(g.nc||0)+1)>4)return;n=5;k=3}const P=(i,j)=>{i%=n;const t=(i+(j%2)*.5)/n*6.2832,f=j/k*Math.PI,r=j===0||j===k?1:1-ir*.6+ir*1.2*hsh(i+sd*3.7,j*1.9+sd),yy=Math.cos(f);return[x+Math.cos(t)*Math.sin(f)*rx*r,y+(yy<0?yy*.72:yy)*ry*r,z+Math.sin(t)*Math.sin(f)*rz*r]};
  let c=0;const T=(p,q,s)=>g.tri(p,q,s,sfuma(a,b,((p[1]+q[1]+s[1])/3-y)/ry*.55+.42+(hsh(++c,sd)-.5)*.34),m);
  for(let j=0;j<k;j++)for(let i=0;i<n;i++){const o=j%2,A=P(i,j),B=P(i+1,j),C=P(i+(o?1:0),j+1),D=P(i+(o?2:1),j+1);if(j===0)T(P(0,0),P(i+1,1),P(i,1));else if(j===k-1)T(A,B,P(0,k));else if(o){T(A,B,C);T(C,B,D)}else{T(A,B,C);T(C,B,D)}}};
// palco di abete: rami a stella che scendono verso le punte
const palco=(g,y,r,h,n,a,b,sd)=>{if(g.lo)n=4;const c=[0,y+h,0],P=i=>{i%=n*2;const t=i/(n*2)*6.2832+sd,q=i%2?r*(.62+.06*hsh(i,sd)):r*(.92+.16*hsh(i,sd));return[Math.cos(t)*q,y+(i%2?.09:-.02)*r*2,Math.sin(t)*q]};for(let i=0;i<n*2;i++)g.tri(P(i+1),P(i),c,sfuma(a,b,.25+(i%2)*.35+.4*hsh(i,sd+2)),0)};
treeG=(g,x,z,s=1,k=0)=>{g.push(x,0,z,hsh(x,z)*6,s);const rad=(r,c,n=4)=>{if(!g.lo)for(let i=0;i<n;i++){const a=i*6.2832/n+.4;g.seg([Math.cos(a)*r*.4,.1,Math.sin(a)*r*.4],[Math.cos(a)*r*1.9,-.06,Math.sin(a)*r*1.9],r*.45,r*.18,c,3,4)}};
  if(k===0){const c='#5f4630';g.cyl(0,-.1,0,.085,.055,.5,7,c,3,0);rad(.075,c);if(!g.lo){g.seg([0,.34,0],[.2,.62,.08],.035,.02,c,3,4);g.seg([0,.3,0],[-.19,.6,-.08],.034,.02,c,3,4)}
    chioma(g,0,.84,0,.34,.3,.34,'#33591f','#7ea63c',8,1);chioma(g,.24,.64,.1,.25,.2,.24,'#33591f','#759d38',8,2,7,4);chioma(g,-.23,.66,-.08,.26,.21,.25,'#2f531d','#6d9636',8,3,7,4);chioma(g,.02,.6,-.25,.22,.17,.2,'#2f531d','#6a9234',8,4,7,4);chioma(g,-.04,.58,.25,.22,.17,.2,'#33591f','#7aa23b',8,5,7,4)}
  else if(k===1){g.cyl(0,-.1,0,.06,.02,1.1,5,'#4e3524',3,0);[[.14,.37,.34],[.32,.32,.32],[.5,.26,.3],[.68,.2,.28],[.86,.13,.27]].forEach(([y,r,h],i)=>palco(g,y,r,h,i>2?5:7,'#1f4430','#4f8350',i*.7+.2))}
  else if(k===2){const c='#dcd7c8';g.seg([0,-.1,0],[.03,.55,.01],.042,.032,c,0,6);g.seg([.03,.55,.01],[.0,1.05,-.01],.032,.014,c,0,5);if(!g.lo)for(let i=0;i<5;i++)g.box(.03*Math.cos(i*2),.1+i*.11,.034*(i%2?1:-1),.035,.018,.014,'#4b443c');g.seg([.02,.5,0],[.16,.76,.06],.016,.009,c,0,4);g.seg([.02,.6,0],[-.14,.84,-.05],.015,.009,c,0,4);
    chioma(g,.0,1.02,0,.2,.32,.2,'#5d8129','#b4cc55',8,4,7,5,.34);chioma(g,.15,.76,.07,.17,.2,.16,'#587c27','#a6c14d',8,5,7,4,.34);chioma(g,-.14,.82,-.06,.16,.2,.16,'#587c27','#a9c44f',8,6,7,4,.34)}
  else if(k===4){const c='#7a5238';g.seg([0,-.1,0],[.05,.42,.02],.07,.052,c,3,7);g.seg([.05,.42,.02],[.02,.92,0],.052,.034,c,3,6);rad(.06,c,3);for(const[a,b]of g.lo?[]:[[.3,.1],[-.26,.16],[.04,-.28],[-.06,.27]])g.seg([.025,.72,0],[a,1.0,b],.026,.014,c,3,4);
    chioma(g,.02,1.1,0,.36,.15,.34,'#23492a','#6b9440',0,1,9,4,.2);chioma(g,.3,1.02,.1,.22,.1,.2,'#23492a','#5f8a3c',0,2,7,4,.2);chioma(g,-.27,1.04,.14,.23,.11,.21,'#23492a','#64903e',0,3,7,4,.2);chioma(g,.03,1.03,-.27,.23,.1,.19,'#1f4326','#5b863a',0,4,7,4,.2)}
  else if(k===5){g.cyl(0,-.1,0,.045,.04,.25,5,'#5b4028',3,0);const n=8,L=[[.1,.07],[.24,.145],[.55,.16],[.9,.125],[1.2,.07],[1.42,0]];let c=0;const P=(i,j)=>{i%=n;const a=i/n*6.2832+j*.3,r=L[j][1]*(.86+.28*hsh(i+3,j));return[Math.cos(a)*r,L[j][0],Math.sin(a)*r]};for(let j=0;j<5;j++)for(let i=0;i<n;i++){const A=P(i,j),B=P(i+1,j),C=P(i,j+1),D=P(i+1,j+1),q=()=>sfuma('#1c3b26','#4d7a42',.1+j*.13+.45*hsh(++c,3));g.tri(B,A,C,q(),0);if(j<4)g.tri(B,C,D,q(),0)}}
  else if(k===6){const c='#8b8377';g.cyl(0,-.1,0,.062,.045,.66,7,c,0,0);rad(.055,c);g.seg([0,.46,0],[.14,.78,.05],.028,.015,c,0,4);g.seg([0,.42,0],[-.13,.74,.07],.027,.015,c,0,4);chioma(g,0,1.08,0,.26,.3,.26,'#3b6424','#93b548',8,7,8,5);chioma(g,.15,.82,.1,.23,.21,.22,'#375f22','#83a840',8,8,7,4);chioma(g,-.17,.84,-.03,.22,.22,.23,'#375f22','#7ea33e',8,9,7,4);chioma(g,.03,.76,-.17,.2,.17,.19,'#33591f','#769b3a',8,10,7,4)}
  else if(k===7){chioma(g,0,.11,0,.19,.15,.17,'#39601f','#86a944',8,11,7,4);chioma(g,.17,.07,.06,.13,.1,.12,'#39601f','#7da23f',8,12,6,4);for(let i=0;i<6;i++){const a=i*1.1,r=.13;g.box(Math.cos(a)*r*.85,.15+.03*hsh(i,2),Math.sin(a)*r*.8,.03,.03,.03,['#f1e9d2','#e7c74a','#c9628f'][i%3])}}
  g.pop()};
const erbaG=g=>{for(let i=0;i<7;i++){const a=i*2.4,r=.03+.07*hsh(i,1),h=.13+.1*hsh(i,2),x=Math.cos(a)*r,z=Math.sin(a)*r,dx=Math.cos(a)*.06,dz=Math.sin(a)*.06,w=.016,p=-Math.sin(a)*w,q=Math.cos(a)*w,c=sfuma('#5f8a33','#a3bf58',hsh(i,3));g.tri([x-p,0,z-q],[x+p,0,z+q],[x+dx,h,z+dz],c);g.tri([x+p,0,z+q],[x-p,0,z-q],[x+dx,h,z+dz],c)}};
// che albero cresce dove: abeti sui monti, pini e cipressi verso il mare e il sud, querce, faggi e betulle in pianura
const specie=(x,z,i,monte)=>{const h=hAt(x+.5,z+.5),sud=W.map==='arc'?0:clamp((z/N-.42)*3,0,1),v=vn(x*.12+80,z*.12),m=vn(x*.07+20,z*.07+50),q=hsh(x,z+i);
  if(monte||v>.6-(h>1.1?.12:0)+sud*.2)return h<.5&&sud>.3?4:1;if(h<.7&&m>.52-sud*.25)return q>.16?4:5;if(m<.33)return q>.35?2:q>.15?6:0;return q>.95?5:q>.52+.2*(m-.5)?6:0};

// ---- rocce
const masso=(g,x,y,z,r,h,a,b,sd=1,m=5,st=0)=>{const n=6+Math.floor(hsh(sd,3)*2),tx=(hsh(sd,5)-.5)*.5,tz=(hsh(sd,6)-.5)*.5,L=st?[[0,1.05],[.3,1],[.32,.9],[.62,.86],[.64,.76],[1,.66]]:[[0,1.08],[.45,1],[.82,.78],[1,.5]];
  const P=(i,j)=>{i%=n;const t=(i+.35*hsh(i,sd))/n*6.2832+sd,q=r*L[j][1]*(.82+.36*hsh(i+sd,7));const X=Math.cos(t)*q,Z=Math.sin(t)*q;return[x+X,y+h*L[j][0]+(j?(X*tx+Z*tz)*L[j][0]:0),z+Z]};let c=0;
  for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const o=st&&j%2,q=()=>sfuma(a,b,o?.85:.12+.22*(j/(L.length-1))+.42*hsh(++c,sd+j*(st?9:1))),A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1);g.tri(B,A,D,q(),m);g.tri(B,D,C,q(),m)}
  const e=L.length-1,O=[x,y+h*1.04,z];for(let i=0;i<n;i++)g.tri(P(i+1,e),P(i,e),O,sfuma(a,b,.75+.25*hsh(i,sd+4)),m)};
const pepita=(g,x,y,z,r,c,sd=1)=>{const p=[[1,0,0],[0,0,1],[-1,0,0],[0,0,-1]].map((v,i)=>[x+v[0]*r*(.8+.5*hsh(i,sd)),y+r*.1,z+v[2]*r*(.8+.5*hsh(i,sd+2))]),t=[x,y+r*(.8+.5*hsh(sd,8)),z],b=[x,y-r*.7,z];for(let i=0;i<4;i++){g.tri(p[(i+1)%4],p[i],t,sfuma(c,'#ffffff',.08+.3*hsh(i,sd)),0);g.tri(p[i],p[(i+1)%4],b,c,0)}};
const cristallo=(g,x,y,z,r,h,c,tx=0,tz=0)=>{g.push(x,y,z,0,1,tx,tz);const n=6,P=(i,q,k)=>{const a=(i%n)/n*6.2832;return[Math.cos(a)*q,k,Math.sin(a)*q]};for(let i=0;i<n;i++){const v=sfuma(c,'#ffffff',.55*hsh(i,h*9));g.quad(P(i+1,r,-.05),P(i,r,-.05),P(i,r*.92,h*.7),P(i+1,r*.92,h*.7),v,0);g.tri(P(i+1,r*.92,h*.7),P(i,r*.92,h*.7),[0,h,0],sfuma(c,'#ffffff',.3+.6*hsh(i,h*5)),0)}g.pop()};
// affioramento di ogni minerale; mina: lascia libero l'ingresso della galleria
const giac=(g,k,R=1,sd=1,mina=0)=>{const al=(x,z)=>g.alt?g.alt(x,z):0,H=(i,j)=>hsh(i+sd*1.7,j),libero=(x,z)=>!(mina&&z>-.25&&Math.abs(x)<.52),giro=(n,r0,r1,f)=>{for(let i=0;i<n;i++){const a=(i+.6*H(i,1))/n*6.2832+sd,r=R*lerp(r0,r1,H(i,2)),x=Math.cos(a)*r,z=Math.sin(a)*r;if(libero(x,z)){g.push(0,al(x,z),0);f(x,z,i);g.pop()}}};
  const suolo=c=>{if(mina){const n=11,P=i=>{const a=i%n/n*6.2832,r=R*(1.02+.22*H(i%n,9));return[Math.cos(a)*r,-.16,Math.sin(a)*r]};for(let i=0;i<n;i++)g.tri(P(i+1),P(i),[0,.05,0],c,11);return}const n=14,P=(i,j)=>{const a=i%n/n*6.2832,r=R*(1.02+.2*H(i%n,9))*j/3,x=Math.cos(a)*r,z=Math.sin(a)*r;return[x,al(x,z)+(j===3?-.03:.035),z]};for(let j=0;j<3;j++)for(let i=0;i<n;i++){if(j)g.tri(P(i,j+1),P(i,j),P(i+1,j),c,11);g.tri(P(i+1,j+1),P(i,j+1),P(i+1,j),c,11)}};
  const cuore=(a,b,st,s=1)=>{if(mina)return;masso(g,-.12*R,-.12,-.16*R,.52*R*s,.78*s,a,b,sd+1,5,st);masso(g,.42*R,-.12,.08*R,.36*R*s,.5*s,a,b,sd+2,5,st);masso(g,-.3*R,-.12,.4*R,.3*R*s,.36*s,a,b,sd+3,5,st)};
  if(k==='stone'){suolo('#a39c88');cuore('#8b877d','#d6d1c3',1);giro(7,.62,.95,(x,z,i)=>masso(g,x,-.08,z,.13+.1*H(i,3),.18+.14*H(i,4),'#8f8b81','#d2cdbf',sd+i+5));giro(9,.7,1.1,(x,z,i)=>pepita(g,x,.02,z,.05+.03*H(i,5),i%2?'#a8a498':'#bdb8aa',i));if(!mina)for(let i=0;i<3;i++){g.push(.62*R-.1*i,.0+(i===2?.15:0),.5*R-(i%2)*.3,.3+i*.2);g.box(0,0,0,.3,.15,.2,['#cfc9b9','#dad4c4','#c4beae'][i],5);g.pop()}}
  else if(k==='ore'){suolo('#7d5238');cuore('#4f3a34','#9a6c58',0,1);giro(7,.6,.95,(x,z,i)=>masso(g,x,-.08,z,.15+.12*H(i,3),.2+.18*H(i,4),i%2?'#54403a':'#7b3f28',i%2?'#9a7466':'#c8693c',sd+i+5));
    if(!mina)for(const[x,y,z,X,Y,Z]of[[-.5,.12,.12,-.3,.6,.02],[-.28,.18,.3,-.02,.64,.1],[.12,.22,.24,.16,.56,-.02],[.3,.08,.4,.46,.36,.2]])g.seg([x*R,y,z*R],[X*R,Y,Z*R],.045,.03,'#c4512a',0,5);giro(11,.45,1.05,(x,z,i)=>pepita(g,x,.05+.04*H(i,8),z,.06+.045*H(i,5),['#b8482a','#6d5a58','#d9824a'][i%3],i))}
  else if(k==='coal'){suolo('#4a4640');const a='#17171b',b='#4c4d57';if(!mina){for(const[x,z,r,h,s]of[[-.12,-.14,.54,.62,1],[.42,.1,.36,.42,2],[-.32,.4,.3,.3,3]]){masso(g,x*R,-.1,z*R,r*R,h*.42,'#5b564e','#8a8478',sd+s);masso(g,x*R,h*.28-.1,z*R,r*R*.93,h*.34,a,b,sd+s,0);masso(g,x*R,h*.58-.1,z*R,r*R*.8,h*.5,'#625c53','#968f82',sd+s)}}
    giro(8,.6,.98,(x,z,i)=>masso(g,x,-.07,z,.12+.1*H(i,3),.15+.15*H(i,4),a,'#5a5c68',sd+i+5,0));giro(15,.35,1.1,(x,z,i)=>pepita(g,x,.04,z,.05+.05*H(i,5),i%3?'#1d1d22':'#34353d',i))}
  else if(k==='gold'){suolo('#9c8a62');cuore('#837b6c','#e4dcc8',0,1);giro(6,.62,.95,(x,z,i)=>masso(g,x,-.08,z,.14+.1*H(i,3),.2+.16*H(i,4),'#8a8272','#ddd4be',sd+i+5));
    if(!mina){for(const[x,y,z,X,Y,Z]of[[-.54,.1,.1,-.36,.62,.0],[-.36,.62,0,-.08,.7,.06],[-.16,.2,.32,.0,.66,.08],[.34,.1,.4,.44,.42,.2],[.44,.42,.2,.6,.34,.1]])g.seg([x*R,y,z*R],[X*R,Y,Z*R],.034,.026,'#f0b52a',0,5);cristallo(g,.12*R,.1,.46*R,.06,.42,'#e9e4ee',.25,-.2);cristallo(g,.2*R,.06,.52*R,.045,.28,'#f3eef6',.4,-.45);cristallo(g,.04*R,.06,.52*R,.045,.3,'#ded8e8',.35,.3)}
    giro(13,.42,1.05,(x,z,i)=>pepita(g,x,.05,z,.045+.04*H(i,5),i%4?'#f2b92c':'#ffd860',i))}
  else if(k==='salt'){suolo('#e4e2da');if(!mina){for(const[x,z,r,h]of[[-.2,-.22,.46,.5],[.4,.02,.32,.34],[-.28,.42,.26,.26]])chioma(g,x*R,.0,z*R,r*R,h,r*R,'#c9d2dc','#ffffff',0,sd+r*9,9,5,.14);}
    giro(9,.35,.95,(x,z,i)=>{g.push(x,.03+.05*H(i,6),z,H(i,3)*3,1,.35*H(i,4),.35*H(i,5));const s=.13+.14*H(i,7);g.box(0,-s*.3,0,s,s,s,i%3?'#f6f8fa':'#f3d9d3',0);g.pop()});giro(6,.4,.8,(x,z,i)=>cristallo(g,x,0,z,.05,.24+.2*H(i,3),i%2?'#dfe9f1':'#f4dfd8',(H(i,4)-.5)*.8,(H(i,5)-.5)*.8));giro(9,.7,1.12,(x,z,i)=>pepita(g,x,.02,z,.045,'#eef1f4',i))}
  else{suolo('#a8623c');if(!mina){for(const[x,z,r]of[[-.24,-.24,.62],[.46,.16,.36]]){masso(g,x*R,-.12,z*R,r*R,.26,'#8a4a2c','#b56a42',sd+r*3);masso(g,(x-.04)*R,.1,(z-.05)*R,r*R*.84,.18,'#c08a52','#dcae74',sd+r*5);masso(g,(x-.08)*R,.24,(z-.1)*R,r*R*.66,.2,'#a4532f','#cf7d4e',sd+r*7)}
      g.cyl(-.12*R,.02,.56*R,.3*R,.28*R,.04,10,'#7a4023',0,0);g.cyl(-.12*R,.03,.56*R,.25*R,.25*R,.02,10,'#6f9aa2',0)}
    giro(9,.62,1.02,(x,z,i)=>masso(g,x,-.06,z,.1+.07*H(i,3),.12+.07*H(i,4),'#96512f','#d08a5a',sd+i+5));giro(7,.5,1.05,(x,z,i)=>pepita(g,x,.02,z,.05,'#bd6f45',i))}};

// ---- strade: un quadro per casella, il disegno nasce nello shader dalla forma degli incroci
const matStrada=(()=>{const m=new THREE.MeshLambertMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNz:NZ},UNI);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec3 aU;varying vec3 vU;varying vec2 vW;`).replace('#include <begin_vertex>',`#include <begin_vertex>
vU=aU;vW=position.xz;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vU;varying vec2 vW;uniform float uSnow;${GLSL_N}
float bitS(float m,float b){return step(.5,mod(floor(m/b+.001),2.));}
float brac(vec2 p,vec2 d){return length(p-d*clamp(dot(p,d),0.,.7));}
float unS(float a,float b){float h=max(.14-abs(a-b),0.)/.14;return min(a,b)-h*h*.035;}
vec3 vorS(vec2 x){vec2 n=floor(x),f=fract(x);float a=9.,b=9.;vec2 id=n;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),c=n+g;vec2 r=g+.5+(vec2(h21(c),h21(c+17.))-.5)*.62-f;float d=dot(r,r);if(d<a){b=a;a=d;id=c;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),h21(id+5.),sqrt(a));}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{ float m=floor(vU.z+.5),pv=bitS(m,256.),xp=bitS(m,1.),zp=bitS(m,2.),xn=bitS(m,4.),zn=bitS(m,8.),n=xp+zp+xn+zn; vec2 p=vU.xy-.5;
  float d=n<.5||n<1.5?length(p):9.;
  if(n>1.5&&n<2.5&&xp+xn>.5&&xp+xn<1.5){ vec2 q=p*vec2(xp-xn,zp-zn); d=(q.x<.3&&q.y<.3)?abs(length(q-.3)-.3):min(max(abs(q.y),.3-q.x),max(abs(q.x),.3-q.y)); }
  else{ if(xp>.5)d=unS(d,brac(p,vec2(1,0))); if(xn>.5)d=unS(d,brac(p,vec2(-1,0))); if(zp>.5)d=unS(d,brac(p,vec2(0,1))); if(zn>.5)d=unS(d,brac(p,vec2(0,-1))); }
  float ar=9.; if(bitS(m,16.)>.5)ar=min(ar,length(min(p,0.))); if(bitS(m,32.)>.5)ar=min(ar,length(min(p*vec2(-1,1),0.))); if(bitS(m,64.)>.5)ar=min(ar,length(min(-p,0.))); if(bitS(m,128.)>.5)ar=min(ar,length(min(p*vec2(1,-1),0.)));
  float piaz=1.-smoothstep(.0,.12,ar), D=min(d,ar), fw=max(fwidth(vW.x),fwidth(vW.y)), k=1.-smoothstep(.018,.075,fw), n1=vnz(vW*1.1+4.),n2=vnz(vW*4.3),n3=vnz(vW*15.),n4=vnz(vW*37.);
  float incr=step(2.5,n); vec3 c; float al;
  if(pv<.5){ float e=(n2-.5)*.1+(n3-.5)*.06, x=D+e; al=1.-smoothstep(.235,.315,x);
    c=mix(vec3(.25,.145,.066),vec3(.42,.275,.135),n1*.55+n2*.3+n3*.15); c*=.84+.3*n4*k+.08;
    float bordo=smoothstep(.14,.27,x); c=mix(c,vec3(.17,.125,.05),bordo*.55);
    float sol=(1.-piaz)*(1.-incr*.75)*(1.-smoothstep(.016,.05,abs(d-.118+(n2-.5)*.02))); c*=1.-.42*sol*(.65+.35*n2); c*=1.+.18*(1.-piaz)*(1.-incr)*(1.-smoothstep(.0,.03,abs(d-.066)));
    float er=(1.-piaz)*(1.-incr)*(1.-smoothstep(.02,.062,d+(n3-.5)*.05))*smoothstep(.42,.7,n2*.6+n1*.4+.08); c=mix(c,vec3(.17,.235,.06)*(.75+.5*n4),er*.75);
    vec2 g=vW*11.,id=floor(g),f=fract(g)-.5-(vec2(h21(id),h21(id+3.))-.5)*.5; float sz=.1+.17*h21(id+8.),st=step(.66,h21(id+1.7)),r=length(f*vec2(1.,1.25)); c=mix(c,c*.55,st*k*(1.-smoothstep(sz,sz+.13,length(f-vec2(.05,.07))))*.8); c=mix(c,mix(vec3(.38,.33,.26),vec3(.62,.56,.46),h21(id+5.)),st*k*(1.-smoothstep(sz-.05,sz,r)));
    float pz=smoothstep(.7,.82,vnz(vW*.8+30.))*smoothstep(.62,.8,n2); c=mix(c,vec3(.12,.085,.05),pz*.55);
  }else{ float x=D+(n3-.5)*.018,w=.3; vec3 v=vorS(vW*vec2(7.4,7.4)); float giu=smoothstep(.03,.13,v.x);
    vec3 pie=mix(vec3(.27,.235,.185),vec3(.55,.495,.4),v.y*.75+n1*.25)*(.86+.24*n4*k)*(1.1-.32*v.z); vec3 ter=vec3(.115,.09,.055)*(.8+.5*n3); c=mix(mix(ter,pie,giu),vec3(.36,.315,.245)*(.9+.2*n1),1.-k);
    float lg=vW.x+vW.y; float gui=(1.-piaz)*(1.-incr)*(1.-smoothstep(.034,.042,abs(d-.125))); float gg=fract(lg*2.9),gt=smoothstep(.0,.035,gg)*smoothstep(1.,.965,gg)*smoothstep(.042,.03,abs(d-.125)); vec3 las=vec3(.52,.49,.43)*(.82+.3*h21(vec2(floor(lg*2.9),3.)))*(.94+.12*n4); c=mix(c,mix(ter*1.3,las,mix(1.,gt,k)),gui);
    float cor=smoothstep(w-.055,w-.045,x); float cg=fract(lg*4.3+.3),ct=smoothstep(.0,.07,cg)*smoothstep(1.,.93,cg)*smoothstep(w-.055,w-.035,x)*smoothstep(w+.004,w-.012,x); vec3 co=vec3(.6,.555,.46)*(.78+.34*h21(vec2(floor(lg*4.3+.3),9.))); c=mix(c,mix(ter,co,mix(1.,ct,k)),cor);
    float mu=smoothstep(.6,.8,n2*.5+n1*.5)*(1.-giu)*k; c=mix(c,vec3(.12,.18,.05),mu*.7);
    float fuo=smoothstep(w,w+.012,x); c=mix(c,vec3(.13,.1,.05),fuo); al=mix(1.,.62*(1.-smoothstep(w,w+.085,x+(n2-.5)*.05)),fuo); }
  c*=mix(vec3(1.),pv>.5?vec3(.62,.6,.62):vec3(.5,.44,.42),uSnow*.85); float ne=uSnow*smoothstep(.1,.3,D+(n2-.5)*.2)*smoothstep(.3,.6,n3*.5+n2*.5); c=mix(c,vec3(.6,.67,.78),ne*.8);
  if(al<.01)discard; diffuseColor=vec4(c,al); }`)};m.customProgramCacheKey=()=>'strada';return m})();
function stradaGeo(L){const P=[],Q=[],U=[],s=1/RS,V=(x,z,i,j,m)=>{const X=x+i*s,Z=z+j*s,a=(X+MG)*RS,b=(Z+MG)*RS,h=hi(a,b),nx=(hi(a-1,b)-hi(a+1,b))*RS/2,nz=(hi(a,b-1)-hi(a,b+1))*RS/2,l=Math.hypot(nx,1,nz);P.push(X,h+.012,Z);Q.push(nx/l,1/l,nz/l);U.push(i*s,j*s,m)};
  for(const[x,z,m]of L)for(let j=0;j<RS;j++)for(let i=0;i<RS;i++){V(x,z,i,j,m);V(x,z,i,j+1,m);V(x,z,i+1,j,m);V(x,z,i+1,j,m);V(x,z,i,j+1,m);V(x,z,i+1,j+1,m)}
  const g=new THREE.BufferGeometry(),A=(n,a)=>g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(a),3));A('position',P);A('normal',Q);A('aU',U);if(P.length)g.computeBoundingSphere();return g}
// sassi e ciuffi d'erba sui bordi liberi
function bordoStrada(g,x,z,m,pv){[[1,0],[0,1],[-1,0],[0,-1]].forEach(([a,b],s)=>{if(m>>s&1)return;for(let i=0;i<2;i++){const r=hsh(x*3+s*7+i,z*5+s);if(r>.42)continue;const t=(hsh(x+s,z+i*3)-.5)*.8,e=.35+.08*hsh(z+i,x+s),X=x+.5+a*e+b*t,Z=z+.5+b*e+a*t,Y=hAt(X,Z);if(r<(pv?.05:.17))pepita(g,X,Y+.005,Z,.028+.035*hsh(x+i,z+s),r<.08?'#a39a88':'#8d8372',x+z*3+s);else if(r>.2){g.push(X,Y-.01,Z,r*20,.75);erbaG(g);g.pop()}}})}
{const M=(g,pv)=>{g.box(0,-.14,0,1.02,.2,1.02,'#6f8f3f',11);g.box(0,.06,0,.62,.035,1.02,pv?'#8f8674':'#9c784b',0);if(pv){for(let j=0;j<7;j++)for(let i=0;i<4;i++)g.box(-.2+i*.133+(j%2?.02:-.02),.09,-.44+j*.147,.115,.03,.125,sfuma('#8f8674','#d3cab6',hsh(i,j)),5);for(const s of[-1,1])for(let j=0;j<5;j++)g.box(s*.31,.06,-.41+j*.205,.08,.09,.185,j%2?'#d8cfbb':'#c5bba6',5)}
    else{for(const s of[-1,1])g.box(s*.15,.09,0,.075,.012,1.02,'#74562f');for(let i=0;i<9;i++)pepita(g,(hsh(i,1)-.5)*.5,.1,(hsh(i,2)-.5)*.9,.035+.02*hsh(i,3),i%2?'#c9b48c':'#a3957c',i)}
    for(const s of[-1,1])for(let i=0;i<3;i++){g.push(s*(.42+.04*(i%2)),.06,-.34+i*.32,i,1.1);erbaG(g);g.pop()}pepita(g,.4,.08,.2,.07,'#a8a090',3);pepita(g,-.41,.08,-.18,.06,'#97907f',4)};RM.road=g=>M(g,0);RM.paved=g=>M(g,1)}
// ---- caserma dei pompieri: rimessa di legno, casa delle pompe in mattoni, compagnia con torre campanaria
{const RO='#b8322a',secchio=(g,x,y,z,s=1,pieno=1)=>{g.cyl(x,y,z,.042*s,.056*s,.085*s,8,RO,3,0);g.cyl(x,y+.06*s,z,.055*s,.057*s,.014*s,8,P.iron,0,0);g.cyl(x,y+.07*s,z,.05*s,.05*s,.004,8,pieno?'#6fb3cc':'#3a2a1c');};
const scala=(g,a,b,w=.11)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],n=Math.round(Math.hypot(...d)/.13);for(const s of[-1,1])g.seg([a[0]+s*w,a[1],a[2]],[b[0]+s*w,b[1],b[2]],.016,.014,'#c08a4e',3,4);for(let i=1;i<n;i++){const t=i/n;g.box(a[0]+d[0]*t,a[1]+d[1]*t-.01,a[2]+d[2]*t,w*2,.018,.018,'#d3a263',3)}};
const campana=(g,x,y,z,s=1)=>{g.cyl(x,y,z,.085*s,.05*s,.1*s,10,'#d9a63a',0,0);g.cyl(x,y-.015*s,z,.1*s,.085*s,.02*s,10,'#c08d28',0,0);g.cyl(x,y+.1*s,z,.05*s,.02*s,.03*s,10,'#d9a63a');g.ball(x,y-.02*s,z,.022*s,.022*s,.022*s,P.iron,0,5,4)};
const rota=(g,x,y,z,r,c=RO)=>{g.push(x,y,z,0,1,0,Math.PI/2);for(let i=0;i<10;i++){const a=i*.6283,b=a+.6283;g.seg([Math.cos(a)*r,0,Math.sin(a)*r],[Math.cos(b)*r,0,Math.sin(b)*r],.017,.017,P.iron,0,4)}for(let i=0;i<5;i++){const a=i*1.2566;g.seg([0,0,0],[Math.cos(a)*r,0,Math.sin(a)*r],.012,.012,c,3,4)}g.cyl(0,-.03,0,.03,.03,.06,7,P.gd);g.pop()};
// carro con tinozza e pompa a bilanciere
const pompa=(g,x,z,r,l)=>{g.push(x,0,z,r);for(const s of[-1,1])for(const q of l?[-.17,.2]:[.02])rota(g,s*.19,.12,q,.115);g.box(0,.13,.01,.3,.05,.56,RO,3);g.box(0,.18,.01,.27,.15,.4,l?'#c9482f':'#8d6236',3);g.box(0,.31,.01,.23,.012,.36,'#6fb3cc');for(const q of[-.16,.18])g.box(0,.2,q,.285,.03,.02,l?P.gd:P.iron);
  if(l){const o=l>1?'#e0b04a':'#b9813a';for(const s of[-1,1])g.cyl(s*.06,.3,.0,.042,.042,.17,9,o);g.ball(0,.52,0,.06,.09,.06,o,0,8,5);g.cyl(0,.32,0,.02,.02,.14,6,o);g.box(0,.47,0,.03,.03,.62,P.tm,3);for(const q of[-.3,.3])g.seg([-.16,.5,q],[.16,.5,q],.015,.015,'#d3a263',3,5);g.seg([0,.54,.04],[.0,.62,.3],.02,.013,o,0,6)}
  else{g.seg([-.0,.3,-.05],[0,.52,.0],.025,.02,P.tm,3,5);g.seg([0,.5,-.24],[0,.56,.24],.018,.016,P.tm,3,5)}
  for(const s of[-1,1])g.seg([s*.1,.15,.28],[s*.05,.06,.62],.014,.014,P.tm,3,4);g.pop()};
// insegna: scudo grande e chiaro con una fiamma sola, inclinato verso chi guarda dall'alto
const scudo=(g,x,y,z,s=1)=>{g.push(x,y,z,0,s*1.5,-.3);const P0=[[-.2,.2],[.2,.2],[.2,-.02],[.13,-.15],[0,-.24],[-.13,-.15],[-.2,-.02]],F=(L,k,zz,c)=>{const q=L.map(v=>[v[0]*k,v[1]*k,zz]);for(let i=0;i<q.length;i++)g.tri([0,-.02*k,zz],q[(i+1)%q.length],q[i],c)},bo=(k,z0,z1,c)=>{for(let i=0;i<P0.length;i++){const a=P0[i],b=P0[(i+1)%P0.length];g.quad([b[0]*k,b[1]*k,z0],[a[0]*k,a[1]*k,z0],[a[0]*k,a[1]*k,z1],[b[0]*k,b[1]*k,z1],c)}};
  bo(1.14,-.02,.03,'#7e1a14');F(P0,1.14,.03,'#a8241a');bo(.92,.03,.042,'#e8bf55');F(P0,.96,.042,'#e8bf55');F(P0,.86,.05,'#fbf3dc');
  const fi=(k,y0,zz,c)=>{const q=[[0,-.13],[.085,-.085],[.105,.0],[.07,.05],[.062,.015],[.035,.09],[-.01,.17],[-.03,.085],[-.065,.045],[-.072,.075],[-.105,.0],[-.085,-.085]].map(v=>[v[0]*k,v[1]*k+y0,zz]);for(let i=0;i<q.length;i++)g.tri([0,y0-.04*k,zz],q[i],q[(i+1)%q.length],c)};fi(1,-.005,.06,'#c9200f');fi(.66,-.035,.068,'#f5851f');fi(.34,-.06,.076,'#ffd84a');g.pop()};
const due3=(g,a,b,c,col)=>g.tri([...a,0],[...b,0],[...c,0],col);
const portone=(g,x,z,w,h,c)=>{g.box(x,.02,z,w+.09,h,.035,PS,1);fan(g,x,.02+h,z+.018,(w+.09)/2,PS,1,8);g.box(x,.02,z+.022,w,h,.012,'#241912');fan(g,x,.02+h,z+.03,w/2,'#241912',0,8);for(const s of[-1,1]){g.push(x+s*w/2,.02,z+.03,s*1.15);g.box(-s*w*.24,0,0,w*.48,h,.028,c,3);for(const y of[.1,h-.12])g.box(-s*w*.24,y,.017,w*.46,.028,.012,P.iron);g.pop()}};
MODEL.pompieri=(g,l)=>{g.box(0,-.3,0,1.9,.32,1.9,l?'#b5a98f':'#a08a62',l?12:11);
  if(!l){ // rimessa aperta con torretta di vedetta
    g.push(-.26,.02,-.36);for(const x of[-.6,0,.6])for(const z of[-.44,.42]){g.box(x,-.1,z,.085,.86,.085,P.tm,3);if(z>0&&x)g.seg([x,.5,z],[x-Math.sign(x)*.2,.74,z],.024,.022,P.wd2,3,4)}
    g.box(0,0,-.44,1.26,.76,.05,'#a27c50',3);for(const s of[-1,1])g.box(s*.6,0,0,.05,.76,.86,'#96714a',3);g.box(0,.7,.42,1.34,.09,.09,P.wd2,3);scandole(g,1.26,.92,.78,.46);scudo(g,0,.82,.5,.85);for(let i=0;i<5;i++)secchio(g,-.44+i*.22,.36,-.36,.95,0);g.box(0,.32,-.36,1.1,.03,.14,P.wd,3);g.pop();
    pompa(g,-.5,.1,.25,0);g.push(.68,0,-.55);for(const a of[-1,1])for(const b of[-1,1])g.seg([a*.21,-.05,b*.21],[a*.14,1.45,b*.14],.034,.028,P.tm,3,5);for(const y of[.4,.9])for(let i=0;i<4;i++){g.push(0,0,0,i*Math.PI/2);g.seg([-.18,y,.18],[.17,y+.38,.16],.015,.015,P.wd2,3,4);g.pop()}g.box(0,1.4,0,.46,.05,.46,P.wd,3);for(let i=0;i<4;i++){g.push(0,1.45,0,i*Math.PI/2);g.box(0,.14,.2,.42,.03,.025,P.wd2,3);g.box(.2,0,.2,.035,.5,.035,P.tm,3);g.pop()}g.hip(0,1.95,0,.46,.26,.46,SCA,3,.07);campana(g,0,1.74,0,.95);scala(g,[0,0,.42],[0,1.42,.24],.08);g.pop()}
  else{const c=l>1?'#c4603f':'#c9765a',h=l>1?1.34:.84,w=1.34,d=.98;g.push(-.24,.02,-.38);g.box(0,-.1,0,w+.08,.2,d+.08,PD,1);g.box(0,.1,0,w,h-.1,d,c,1);spigoli(g,w,d,h,PS);g.box(0,.72,0,w+.05,.045,d+.05,PS);const n=l>1?3:2,pw=l>1?.27:.38;for(let i=0;i<n;i++)portone(g,(i-(n-1)/2)*(l>1?.43:.6),d/2+.0,pw,l>1?.38:.36,RO);
    if(l>1){for(let i=0;i<3;i++)win(g,(i-1)*.43,.99,d/2+.005,0,1.05);for(const z of[-.22,.22])win(g,-w/2-.005,.99,z,3,1);g.box(0,h,0,w+.12,.06,d+.12,PS);coppi(g,0,h+.06,0,w,.36,d,P.red);scudo(g,0,h+.2,d/2+.1,.95)}
    else{g.box(0,h,0,w+.09,.05,d+.09,PS);coppi(g,0,h+.05,0,w,.34,d,P.red);scudo(g,0,h+.12,d/2+.06,.85);for(const z of[-.22,.22])win(g,-w/2-.005,.42,z,3,.95)}g.pop();
    // torre della campana, dove si asciugano anche le tele
    const T=l>1?2.25:1.55,t=l>1?.5:.44;g.push(.7,.02,-.52);g.box(0,-.1,0,t+.08,.26,t+.08,PD,1);g.box(0,.1,0,t,T-.1,t,l>1?'#cf6d48':c,1);for(const y of l>1?[.75,1.5]:[.8])g.box(0,y,0,t+.05,.045,t+.05,PS);for(const y of l>1?[.98,1.7]:[1.02])win(g,0,y,t/2+.005,0,.85);uscio(g,0,t/2+.01,.2,.38);g.box(0,T,0,t+.12,.06,t+.12,PS);for(const a of[-1,1])for(const b of[-1,1])g.box(a*t*.42,T+.06,b*t*.42,.075,.42,.075,PS);g.box(0,T+.46,0,t+.1,.05,t+.1,PS);campana(g,0,T+.27,0,1.2);coppi(g,0,T+.51,0,t,.24,t,P.red);
    if(l>1){g.push(0,1.32,t/2+.01,0,1,Math.PI/2);g.cyl(0,0,0,.12,.12,.02,14,P.gd);g.cyl(0,.02,0,.1,.1,.008,14,'#f4ecd6');g.box(0,.03,-.03,.014,.006,.07,P.dk);g.box(.025,.03,0,.05,.006,.014,P.dk);g.pop()}banner(g,0,T+.74,0,P.lap,.6);g.pop();
    pompa(g,-.5,.55,.35,l);if(l>1)pompa(g,.62,.35,-.5,2)}
  // cortile: vasca, secchi in fila, scale, manichette arrotolate
  const vx=.62,vz=l>1?.78:.62;if(l){g.box(vx,0,vz,.5,.17,.26,PS,1);g.box(vx,.15,vz,.42,.03,.18,'#6fb3cc')}else{g.cyl(vx,0,vz,.17,.18,.22,10,P.wd2,3,0);g.cyl(vx,.19,vz,.16,.16,.01,10,'#6fb3cc');for(const y of[.04,.15])g.cyl(vx,y,vz,.185,.185,.022,10,P.iron,0,0)}
  for(let i=0;i<4+l;i++)secchio(g,-.12+i*.13,.02,.84,1,i%2);scala(g,[.36,.02,l?.24:.2],[.34,l>1?1.25:.86,l?.13:.08]);if(!l){barrel(g,.86,.1,1.1);barrel(g,.86,.32,1)}
  for(const[x,z]of l?[[-.86,.24],[-.86,.42]]:[[-.86,.62]])for(let i=0;i<3;i++)g.cyl(x,.02+i*.035,z,.1-.012*i,.1-.012*i,.033,10,i%2?'#c9b58a':'#dccba4',9);
  g.push(-.86,.02,-.05-.0);g.box(0,0,.0,.03,.5,.03,P.tm,3);for(const y of[.2,.36])g.seg([0,y,0],[.1,y+.03,.0],.012,.012,P.iron,0,4);g.pop()}}
