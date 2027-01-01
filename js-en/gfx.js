// Costruttore di geometrie low-poly e materiale con motivi procedurali (pietra, tegole, assi, paglia, neve).
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, sst=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const hsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function vn(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
  return lerp(lerp(hsh(i,j),hsh(i+1,j),u),lerp(hsh(i,j+1),hsh(i+1,j+1),u),v)}
const fbm=(x,y)=>vn(x,y)*.55+vn(x*2.1+7,y*2.1+3)*.28+vn(x*4.3+1,y*4.3+9)*.17;
// lo stato sta in un Int32Array: con una variabile semplice il codice ottimizzato dal browser poteva dare sequenze diverse, e quindi un'altra mappa a parità di seed
function rng(s0){const st=new Int32Array(1);st[0]=s0;return()=>{const s=st[0]=st[0]+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const colCache={};
const lin=h=>colCache[h]||(colCache[h]=(()=>{const c=new THREE.Color(h).convertSRGBToLinear();return[c.r,c.g,c.b]})());

const UNI={uSnow:{value:0},uAut:{value:0},uCrop:{value:new THREE.Color('#8fae3c').convertSRGBToLinear()},uT:{value:0}};
// aM: 0 liscio 1 pietra 2 tegole 3 assi 4 paglia 5 intonaco 6 finestra 7 coltura 8 fogliame 9 personaggi (senza neve) 10 fuoco 11 terreno 12 selciato
const GLSL_N=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
function makeMat(o={}){
  const u=o.uni||UNI, m=new THREE.MeshLambertMaterial({vertexColors:true,side:o.side||THREE.FrontSide,transparent:!!o.ghost,opacity:o.ghost?.88:1});
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u); if(o.tint)s.uniforms.uTint=o.tint;
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      attribute float aM; varying float vM; varying vec3 vP; varying vec3 vN0; varying float vUp; varying vec2 vW; uniform float uT;
      ${o.anim?'attribute float aL; attribute vec3 aA; attribute vec4 aP,aB,aC;':''}${o.terr?'attribute vec4 aS,aT; varying vec4 vS,vT;':''}`)
    .replace('#include <begin_vertex>',`#include <begin_vertex>
      ${o.terr?'vS=aS; vT=aT; ':''}vM=aM; vP=position; vN0=normal; vec3 nw=normal; vec4 wq=vec4(position,1.);
      #ifdef USE_INSTANCING
        nw=mat3(instanceMatrix)*nw; wq=instanceMatrix*wq;
      #endif
      nw=normalize(mat3(modelMatrix)*nw); vUp=nw.y; wq=modelMatrix*wq; vW=wq.xz;
      ${o.anim?`{ vec3 q=(transformed-aP.xyz)/aP.w; float al=abs(aL);
        if(al>.5&&al<1.5){ float dn=max(0.,.2-q.y), up=max(0.,cos(aA.x)*aL)*aA.y*smoothstep(.17,.02,q.y);
          q.z+=sin(aA.x)*aA.y*aL*(.2-q.y)*1.1-up*.05+aL*aC.z*dn*.62; q.x+=aL*aC.z*dn*.2; q.y+=up*.05; }
        else if(aL>1.5&&aL<2.5){ float k=aA.z, yy=q.y-.26, c=cos(k), s=sin(k), z=q.z; q.y=.26+yy*c-z*s; q.z=yy*s+z*c; }
        else if(aL>9.5){ float k=aA.x*.084/aP.w, c=cos(k), s=sin(k), z=q.z; q.z=q.y*s+z*c; q.y=q.y*c-z*s; }
        else if(aL>2.5){ float a=clamp(-aA.z/1.5,0.,1.), sw=sin(aA.x)*aA.y*.75, k=0., yw=0., dz=0., dy=0.;
          if(aL<3.5) k=sw-aC.x*.5;
          else if(aL<4.5){ k=(a>0.?(a<.25?-a*2.4:mix(-.6,1.05,(a-.25)/.75)):-sw*.25)+aB.x; yw=aC.y; }
          else if(aL<5.5){ k=aB.x; dz=(a*.14+aB.y)*clamp(length(q-vec3(.098,.362,0.))/.15,0.,1.); yw=aC.y*.4; }
          else if(aL<6.5) k=-sw*step(-1.,aB.x)+aB.x;
          else if(aL>7.5&&aL<8.5){ k=-aC.x*.35; dz=aC.x*.05; dy=aC.x*.05; }
          if(k!=0.){ float yy=q.y-.362, c=cos(k), s=sin(k), z=q.z; q.y=.362+yy*c-z*s; q.z=yy*s+z*c; }
          if(yw!=0.){ float xx=q.x-.09, c=cos(yw), s=sin(yw), z=q.z; q.x=.09+xx*c+z*s; q.z=z*c-xx*s; }
          q.z+=dz; q.y+=dy;
          if(aL>8.5){ float f=clamp((.375-q.y)/.33,0.,1.); q.z-=f*f*(aA.y*(.11+.03*sin(aA.x*2.))+max(0.,aB.w)*.12+.014*sin(uT*2.1+vW.x*3.+vW.y)); }
          float tw=(aB.z+sin(aA.x)*aA.y*.16)*(1.-.65*smoothstep(.405,.435,q.y)*step(6.5,aL)*step(aL,7.5)), c=cos(tw), s=sin(tw), x=q.x;
          q.x=x*c+q.z*s; q.z=q.z*c-x*s;
          float ln=aB.w+aA.y*.05, h=max(0.,q.y-.2); q.z+=h*sin(ln); q.y-=h*(1.-cos(ln))+aC.z*.02; q.x+=h*sin(aC.w); }
        transformed=q*aP.w+aP.xyz; }`:''}
      if(aM>7.5&&aM<8.5){ transformed.x+=sin(uT*1.3+vW.x*.7+vW.y*.5)*.02*position.y; }`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying float vM; varying vec3 vP; varying vec3 vN0; varying float vUp; varying vec2 vW;
      uniform float uSnow,uAut,uT; uniform vec3 uCrop; ${o.tint?'uniform vec3 uTint;':''} ${o.terr?'varying vec4 vS,vT;'+(QUAL?'':'\n#define TERR_LQ\n'):''} ${GLSL_N} ${o.terr?GLSL_NT:''}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      { vec3 c=diffuseColor.rgb; vec3 an=abs(vN0); float M=floor(vM+.5);
        vec2 uv = (an.y>.93)? vP.xz : vec2(an.x>an.z? vP.z : vP.x, vP.y);
        float fw=max(fwidth(uv.x),fwidth(uv.y)); 
        if(M==1.){ vec2 q=uv*vec2(5.5,10.); float row=floor(q.y); q.x+=mod(row,2.)*.5; vec2 id=floor(q),f=fract(q); float k=1.-smoothstep(.03,.11,fw);
          float mo=smoothstep(0.,.13,f.x)*smoothstep(1.,.87,f.x)*smoothstep(0.,.16,f.y)*smoothstep(1.,.84,f.y);
          c*=mix(1.,(.68+.32*mo)*(.86+.28*h21(id+3.1)),k); }
        else if(M==2.){ vec2 q=uv*vec2(9.,11.); float row=floor(q.y); q.x+=mod(row,2.)*.5; vec2 id=floor(q),f=fract(q); float k=1.-smoothstep(.03,.1,fw);
          float sh=smoothstep(0.,.35,f.y-.25*pow(abs(f.x-.5)*2.,2.)*1.); c*=mix(.95,(.66+.4*sh)*(.82+.36*h21(id+1.7)),k); }
        else if(M==3.){ float q=uv.x*10.; float id=floor(q),f=fract(q); float k=1.-smoothstep(.04,.12,fw);
          c*=mix(1.,(.72+.28*smoothstep(0.,.12,f))*(.84+.3*h21(vec2(id,2.)))*(.93+.14*vnz(uv*vec2(40.,5.))),k); }
        else if(M==4.){ float k=1.-smoothstep(.03,.12,fw); c*=mix(.95,.7+.42*vnz(uv*vec2(42.,7.))+.12*step(.5,fract(uv.y*5.)),k); }
        else if(M==5.){ c*=.9+.18*vnz(uv*6.+3.); }
        else if(M==7.){ c*=uCrop*(1.6+.7*vnz(vW*9.)); }
        else if(M==8.){ float r=h21(floor(vW*1.7)); vec3 au=mix(vec3(.55,.2,.03),vec3(.62,.36,.05),r); c=mix(c,au*(.6+c.g*2.),uAut*step(.25,r)); c*=.85+.3*vnz(vP.xz*8.+vP.y*9.); }
        else if(M==10.){ c*=1.2+.5*vnz(vW*3.+uT*4.); }
        ${o.terr?'else if(M==11.)'+GLSL_T:''}
        else if(M==11.||M==13.){ float a=vnz(vW*.9),b=vnz(vW*5.),d=vnz(vW*17.); c*=.8+.2*a+.14*b+.16*d; }
        else if(M==12.){ vec2 q=vW*7.; vec2 id=floor(q); vec2 f=fract(q)-.5-(vec2(h21(id),h21(id+9.))-.5)*.3; float k=1.-smoothstep(.05,.14,fw);
          c*=mix(.95,(.7+.38*(1.-smoothstep(.3,.52,length(f))))*(.82+.34*h21(id+4.)),k); }
        float sn=uSnow*smoothstep(.35,.7,vUp)*(M==9.||M==10.||M==6.?0.:1.);
        if(M==11.||M==12.) sn*=smoothstep(1.02-uSnow*.95,1.2-uSnow*.6,.35+vnz(vW*1.3)*.5+vnz(vW*6.)*.3)*(M==12.?.45:1.);
        // le strade restano leggibili sotto la neve: fango scuro e solchi sgombri
        if(M==12.||M==13.){ sn*=M==12.?.16:.15; c*=mix(vec3(1.),M==13.?vec3(.5,.44,.42):vec3(.62,.6,.62),uSnow*.85); }
        c=mix(c,(M==11.||M==12.?vec3(.5,.57,.69)*(.86+.22*vnz(vW*2.3)):vec3(.6,.67,.78)),clamp(sn,0.,1.)*.93);
        ${o.tint?'c=mix(c,uTint,.34+.1*sin(uT*4.));':''}
        diffuseColor.rgb=c; }`)
    .replace('#include <emissivemap_fragment>',`if(floor(vM+.5)==10.) totalEmissiveRadiance+=vec3(1.,.42,.08)*1.1; if(floor(vM+.5)==6.) totalEmissiveRadiance+=vec3(.05,.04,.02)+vec3(.9,.5,.12)*uSnow*.55;`);
  };
  m.customProgramCacheKey=()=>'bc'+(o.anim?1:0)+(o.tint?1:0)+(o.terr?'t'+(QUAL?1:0):'');
  return m;
}

class Geo{
  constructor(){this.p=[];this.n=[];this.c=[];this.m=[];this.l=[];this.M=new THREE.Matrix4();this.st=[];this.limb=0;this.smoke=null;this.ao=1;this.b=[];this.base=[0,0,0,1]}
  push(x=0,y=0,z=0,ry=0,s=1,rx=0,rz=0){this.st.push(this.M.clone());
    const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(s,s,s));this.M.multiply(m);return this}
  pop(){this.M=this.st.pop();return this}
  tri(a,b,c,col,m=0){const e=this.M.elements,t=v=>[e[0]*v[0]+e[4]*v[1]+e[8]*v[2]+e[12],e[1]*v[0]+e[5]*v[1]+e[9]*v[2]+e[13],e[2]*v[0]+e[6]*v[1]+e[10]*v[2]+e[14]];
    a=t(a);b=t(b);c=t(c);const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;const k=lin(col);
    for(const v of[a,b,c]){this.p.push(v[0],v[1],v[2]);this.n.push(nx,ny,nz);const s=this.ao?lerp(.62,1,clamp(v[1]/.55,0,1)):1;this.c.push(k[0]*s,k[1]*s,k[2]*s);this.m.push(m);this.l.push(this.limb);if(this.an)this.b.push(...this.base)}}
  quad(a,b,c,d,col,m){this.tri(a,b,c,col,m);this.tri(a,c,d,col,m)}
  box(x,y,z,w,h,d,col,m=0,tw=1){if(this.lo&&Math.max(w,h,d)<.03)return this;const a=w/2,b=d/2,A=a*tw,D=b*tw,Y=y+h; // tw: rastremazione in alto
    const p=[[x-a,y,z-b],[x+a,y,z-b],[x+a,y,z+b],[x-a,y,z+b],[x-A,Y,z-D],[x+A,Y,z-D],[x+A,Y,z+D],[x-A,Y,z+D]];
    this.quad(p[3],p[2],p[6],p[7],col,m);this.quad(p[1],p[0],p[4],p[5],col,m);this.quad(p[2],p[1],p[5],p[6],col,m);this.quad(p[0],p[3],p[7],p[4],col,m);this.quad(p[7],p[6],p[5],p[4],col,m);
    if(y>.25)this.quad(p[0],p[1],p[2],p[3],col,m);return this}
  cyl(x,y,z,r0,r1,h,n,col,m=0,cap=1){if(this.lo)n=Math.min(n,Math.max(r0,r1)>.06?7:4);for(let i=0;i<n;i++){const a=i/n*6.2832+.26,b=(i+1)/n*6.2832+.26,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      const p=[x+ca*r0,y,z+sa*r0],q=[x+cb*r0,y,z+sb*r0],P=[x+ca*r1,y+h,z+sa*r1],Q=[x+cb*r1,y+h,z+sb*r1];
      if(r0>0&&r1>0)this.quad(q,p,P,Q,col,m);else if(r1===0)this.tri(q,p,P,col,m);
      if(cap&&r1>0)this.tri([x,y+h,z],Q,P,col,m)}return this}
  blob(x,y,z,rx,ry,rz,col,m=0,sd=1){const n=7,k=4,P=(i,j)=>{const a=(i%n)/n*6.2832,b=j/k*Math.PI,j1=j===0||j===k?1:.88+.24*hsh(i%n+sd*3,j+sd);return[x+Math.cos(a)*Math.sin(b)*rx*j1,y+Math.cos(b)*ry*j1,z+Math.sin(a)*Math.sin(b)*rz*j1]};
    for(let j=0;j<k;j++)for(let i=0;i<n;i++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);if(j)this.tri(a,b,c,col,m);if(j<k-1)this.tri(a,c,d,col,m)}return this}
  // tetto a due falde con spessore; ax: direzione del colmo
  gable(x,y,z,w,h,d,col,m,wc,wm,ax='x',ov=.1){this.push(x,y,z,ax==='x'?0:Math.PI/2);if(ax!=='x')[w,d]=[d,w];
    const a=w/2,b=d/2,t=.055,A=a+ov,k=h/b,B2=b+ov,ye=-ov*k;
    this.tri([a,0,b],[a,0,-b],[a,h,0],wc,wm);this.tri([-a,0,-b],[-a,0,b],[-a,h,0],wc,wm);
    for(const s of[1,-1]){const e0=[-A*s,ye+t,B2*s],e1=[A*s,ye+t,B2*s],r1=[A*s,h+t,0],r0=[-A*s,h+t,0],dn=v=>[v[0],v[1]-t,v[2]];
      this.quad(e0,e1,r1,r0,col,m);this.quad(dn(e0),dn(e1),e1,e0,col,0);this.quad(dn(e1),dn(r1),r1,e1,col,0);this.quad(dn(r0),dn(e0),e0,r0,col,0);this.quad(dn(e1),dn(e0),dn(r0),dn(r1),'#3a2a1e',0)}
    this.box(0,h+t-.02,0,A*2,.05,.07,col,0);return this.pop()}
  hip(x,y,z,w,h,d,col,m,ov=.08){const a=w/2+ov,b=d/2+ov;const r=Math.max(0,a-b),q=Math.max(0,b-a),R=[x+r,y+h,z+q],L=[x-r,y+h,z-q];const c=[[x-a,y,z-b],[x+a,y,z-b],[x+a,y,z+b],[x-a,y,z+b]];
    if(a>=b){this.quad(c[3],c[2],R,L,col,m);this.quad(c[1],c[0],L,R,col,m);this.tri(c[2],c[1],R,col,m);this.tri(c[0],c[3],L,col,m)}
    else{this.quad(c[2],c[1],L,R,col,m);this.quad(c[0],c[3],R,L,col,m);this.tri(c[3],c[2],R,col,m);this.tri(c[1],c[0],L,col,m)}return this}
  // tronco di cono ellittico, sfera regolare e segmento fra due punti: servono ai personaggi
  ell(x,y,z,rx0,rz0,rx1,rz1,h,n,col,m=9,cap=0){if(this.lo){if(h>0&&h<.021&&rx0<.1)return this;n=6}for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=[x+Math.cos(a)*rx0,y,z+Math.sin(a)*rz0],q=[x+Math.cos(b)*rx0,y,z+Math.sin(b)*rz0],P=[x+Math.cos(a)*rx1,y+h,z+Math.sin(a)*rz1],Q=[x+Math.cos(b)*rx1,y+h,z+Math.sin(b)*rz1];this.quad(q,p,P,Q,col,m);if(cap)this.tri([x,y+h,z],Q,P,col,m)}return this}
  ball(x,y,z,rx,ry,rz,col,m=9,n=8,k=5,v0=0,v1=1){if(this.lo){if(Math.max(rx,ry,rz)<.025)return this;n=5;k=v1<.7?2:3}const P=(i,j)=>{const a=(i%n)/n*6.2832,b=lerp(v0,v1,j/k)*Math.PI;return[x+Math.cos(a)*Math.sin(b)*rx,y+Math.cos(b)*ry,z+Math.sin(a)*Math.sin(b)*rz]};for(let j=0;j<k;j++)for(let i=0;i<n;i++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);if(j||v0>0)this.tri(a,b,c,col,m);if(j<k-1||v1<1)this.tri(a,c,d,col,m)}return this}
  seg(a,b,r0,r1,col,m=9,n=6){if(this.lo){if(Math.max(r0,r1)<.006)return this;n=4}const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(d[0]/L,d[1]/L,d[2]/L));this.st.push(this.M.clone());this.M.multiply(new THREE.Matrix4().compose(new THREE.Vector3(...a),q,new THREE.Vector3(1,1,1)));this.cyl(0,0,0,r0,r1,L,n,col,m,1);return this.pop()}
  smooth(){const M=new Map(),p=this.p,n=this.n,k=i=>Math.round(p[i]*2500)+','+Math.round(p[i+1]*2500)+','+Math.round(p[i+2]*2500);for(let i=0;i<p.length;i+=3){const q=k(i);(M.get(q)||M.set(q,[]).get(q)).push(i)}const o=n.slice();for(const L of M.values())for(const i of L){let x=0,y=0,z=0;for(const j of L)if(n[i]*n[j]+n[i+1]*n[j+1]+n[i+2]*n[j+2]>.35){x+=n[j];y+=n[j+1];z+=n[j+2]}const l=Math.hypot(x,y,z)||1;o[i]=x/l;o[i+1]=y/l;o[i+2]=z/l}this.n=o}
  build(anim){if(this.sm)this.smooth();const g=new THREE.BufferGeometry(),f=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);
    g.setAttribute('position',f(this.p,3));g.setAttribute('normal',f(this.n,3));g.setAttribute('color',f(this.c,3));g.setAttribute('aM',f(this.m,1));if(anim){g.setAttribute('aL',f(this.l,1));g.setAttribute('aP',f(this.b,4))}
    if(this.p.length)g.computeBoundingSphere();g.smoke=this.smoke;return g}
}
// miniature 3D per icone di risorse, edifici e truppe
const Thumb=(()=>{let r,sc,cam,mat,cache={};
  function init(){r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(112,112);r.outputEncoding=THREE.sRGBEncoding;
    sc=new THREE.Scene();sc.add(new THREE.HemisphereLight('#dfeaff','#8a7a5e',.75));const l=new THREE.DirectionalLight('#fff1d6',.95);l.position.set(3,5,4);sc.add(l);
    cam=new THREE.OrthographicCamera(-1,1,1,-1,-20,40);mat=makeMat({uni:{uSnow:{value:0},uAut:{value:0},uCrop:{value:new THREE.Color('#d9a93a').convertSRGBToLinear()},uT:{value:0}}})}
  const T=(key,fn,zoom=1,px=112)=>{if(cache[key])return cache[key];if(!r)init();const g=fn().build();g.computeBoundingBox();const s=g.boundingSphere,me=new THREE.Mesh(g,mat);sc.add(me);
    const R=s.radius*.86/zoom;cam.left=-R;cam.right=R;cam.top=R;cam.bottom=-R;cam.updateProjectionMatrix();cam.position.set(s.center.x+3,s.center.y+2.9,s.center.z+4.4);cam.lookAt(s.center);
    r.setSize(px,px);r.render(sc,cam);const c=document.createElement('canvas');c.width=c.height=px;c.getContext('2d').drawImage(r.domElement,0,0,px,px);sc.remove(me);g.dispose();
    return cache[key]={c,u:c.toDataURL()}};T.clear=()=>{cache={}};return T})();
