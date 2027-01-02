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
// il rumore di base sta in una piccola immagine che si ripete: leggerla costa molto meno che ricalcolarlo per ogni punto dello schermo
const NZ={value:(()=>{const C=64,K=4,S0=C*K,d=new Uint8Array(S0*S0),f=t=>t*t*(3-2*t),h=(x,y)=>hsh(x%C+.37,y%C+1.91);for(let y=0;y<S0;y++)for(let x=0;x<S0;x++){const i=Math.floor(x/K),j=Math.floor(y/K),u=f(x%K/K),v=f(y%K/K);d[y*S0+x]=Math.round(255*lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v))}const t=new THREE.DataTexture(d,S0,S0,THREE.RedFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t})()};
const GLSL_N=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
#if __VERSION__ >= 300
uniform sampler2D uNz;
float vnz(vec2 p){return textureLod(uNz,(p+.125)*.015625,0.).r;}
#else
float vnz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
#endif
`;
// ombre morbide: dove il punto è tutto in luce o tutto in ombra (quasi ovunque) bastano quattro letture invece di sedici, il bordo resta uguale
{const C=THREE.ShaderChunk,k='shadowmap_pars_fragment',t=C[k],i=t.indexOf('SHADOWMAP_TYPE_PCF_SOFT'),j=t.indexOf('shadow = (',i),e=t.indexOf(');',t.indexOf('1.0 / 9.0',j)-1);
 if(i>0&&j>0&&e>0){const c=t.slice(j,e+2),q=(x,y)=>'texture2DCompare(shadowMap,uv+vec2('+x+','+y+'),shadowCoord.z)';
  C[k]=t.slice(0,j)+'float c4='+q('-dx','-dy')+'+'+q('2.*dx','-dy')+'+'+q('-dx','2.*dy')+'+'+q('2.*dx','2.*dy')+';\nif(c4<.5)shadow=0.;else if(c4<3.5||'+q('dx*.5','dy*.5')+'<.5){\n'+c+'\n}\n'+t.slice(e+2)}}
function makeMat(o={}){
  const u=o.uni||UNI, m=new THREE.MeshLambertMaterial({vertexColors:true,side:o.side||THREE.FrontSide,transparent:!!o.ghost,opacity:o.ghost?.88:1});
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u,{uNz:NZ}); if(o.tint)s.uniforms.uTint=o.tint;
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      attribute float aM; varying float vM; varying vec3 vP; varying vec3 vN0; varying float vUp; varying vec2 vW; varying float vB; uniform float uT;
      ${o.anim?'attribute float aL; attribute vec3 aA; attribute vec4 aP,aB,aC;':''}${o.terr?'attribute vec4 aS,aT; varying vec4 vS,vT;':''}`)
    .replace('#include <begin_vertex>',`#include <begin_vertex>
      ${o.terr?'vS=aS; vT=aT; ':''}vM=aM; vP=position; vN0=normal; vec3 nw=normal; vec4 wq=vec4(position,1.);
      #ifdef USE_INSTANCING
        nw=mat3(instanceMatrix)*nw; wq=instanceMatrix*wq;
      #endif
      nw=normalize(mat3(modelMatrix)*nw); vUp=nw.y; wq=modelMatrix*wq; vW=wq.xz; vB=fract(sin(modelMatrix[3].x*12.99+modelMatrix[3].z*78.23)*437.58);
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
      varying float vM; varying vec3 vP; varying vec3 vN0; varying float vUp; varying vec2 vW; varying float vB;
      uniform float uSnow,uAut,uT; uniform vec3 uCrop; ${o.tint?'uniform vec3 uTint;':''} ${o.terr?'varying vec4 vS,vT;'+(QUAL?'':'\n#define TERR_LQ\n'):''} ${GLSL_N} ${o.terr?GLSL_NT:''}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      float bH=0.; // rilievo dei materiali: lo legge la luce poco più sotto
      { vec3 c=diffuseColor.rgb; vec3 an=abs(vN0); float M=floor(vM+.5);
        // coordinate stese sulla faccia: lungo la parete o lungo la falda, qualunque sia la sua direzione
        float hz=length(vN0.xz); vec2 tg=hz>.05?vec2(-vN0.z,vN0.x)/hz:vec2(1.,0.);
        vec2 uv = (hz<.12)? vP.xz : vec2(dot(vP.xz,tg), vP.y/max(hz,.3));
        float fw=max(fwidth(uv.x),fwidth(uv.y)), bas=hz>.3?smoothstep(.34,0.,vP.y):0.;
        if(M==1.){ // mattoni se il colore è rossiccio, altrimenti conci di pietra di altezza diversa
          float ro=step(c.g*1.72,c.r); vec2 q=uv*(ro>.5?vec2(7.4,20.):vec2(4.6,9.5)); if(ro<.5)q.y+=.28*sin(q.y*1.9);
          float row=floor(q.y); q.x+=mod(row,2.)*.5+(1.-ro)*h21(vec2(row,7.))*.6; vec2 id=floor(q),f=fract(q); float k=1.-smoothstep(.05,.16,fw*(ro>.5?1.7:1.));
          float mo=smoothstep(0.,ro>.5?.07:.06,f.x)*smoothstep(1.,ro>.5?.93:.94,f.x)*smoothstep(0.,ro>.5?.16:.11,f.y)*smoothstep(1.,ro>.5?.84:.89,f.y), r=h21(id+3.1), g=vnz(uv*34.);
          vec3 pz=c*(.74+.42*r)*(.9+.2*g); pz=mix(pz,pz*(ro>.5?vec3(.72,.66,.68):vec3(1.06,.98,.86)),step(.72,h21(id+8.3)));
          vec3 ma=ro>.5?mix(c,vec3(.56,.5,.42),.62)*.86:c*.58; c=mix(c*.94,mix(ma,pz,mo),k);
          c*=mix(1.,.72+.28*vnz(uv*vec2(5.,1.7)+vB*9.),.55); c=mix(c,c*vec3(.66,.7,.56),bas*(.35+.5*vnz(uv*6.))); bH=k*(mo*.011+g*.004*mo+r*.004); }
        else if(M==2.){ // coppi: canali e coperte alternati, file sovrapposte, cotto di tante infornate, licheni
          vec2 q=uv*vec2(12.5,8.2); float col=floor(q.x), row=floor(q.y+h21(vec2(col,1.))*.16); vec2 f=vec2(fract(q.x),fract(q.y+h21(vec2(col,1.))*.16)); float k=1.-smoothstep(.045,.15,fw), r=h21(vec2(col,row)+1.7), r2=h21(vec2(col,row)+6.1);
          float cu=sin(f.x*3.1416), ro=step(c.b*1.35,c.r); float lab=smoothstep(.0,.13,f.y);
          vec3 t=c*(.8+.36*r); t=mix(t,dot(c,vec3(.45,.4,.15))*vec3(1.28,.98,.74),ro*(.24+.34*r2)); t=mix(t,t*vec3(.62,.56,.56),ro*step(.86,r2)); t=mix(t,t*vec3(1.22,1.16,.98),ro*step(.9,r));
          c=mix(t*.93,t*(.5+.6*pow(cu,.6))*(.64+.36*lab),k); if(k<1.)c=mix(mix(c,dot(c,vec3(.4,.4,.2))*vec3(1.2,.98,.78),ro*.3*(1.-k)),c,k);
          float li=vnz(uv*2.1+vB*17.)*.6+vnz(uv*9.)*.4; c=mix(c,c*.62+vec3(.05,.06,.025),smoothstep(.54,.8,li)*.62); c*=.9+.18*vnz(uv*vec2(1.3,.8)+vB*5.); bH=k*(cu*.02+(1.-f.y)*.011*lab); }
        else if(M==3.){ // tavole: venature, nodi, chiodi e legno ingrigito dalle stagioni
          float q=uv.x*8.5,id=floor(q),f=fract(q),k=1.-smoothstep(.05,.15,fw),r=h21(vec2(id,2.)),gi=step(.985,fract(uv.y*.62+r*3.)); float ve=vnz(vec2(uv.x*64.+r*40.,uv.y*3.2+r*9.)), v2=vnz(vec2(uv.x*17.,uv.y*1.1+r*5.));
          float bo=smoothstep(0.,.09,f)*smoothstep(1.,.91,f)*(1.-gi); vec3 t=c*(.76+.42*r)*(.8+.34*ve); t=mix(t,dot(t,vec3(.4,.42,.18))*vec3(1.06,1.02,.95),.22+.36*v2); c=mix(c*.88,t*(.42+.58*bo),k);
          c=mix(c,c*vec3(.6,.6,.54),bas*(.4+.5*vnz(uv*5.))); bH=k*(bo*.012+ve*.0045); }
        else if(M==4.){ // paglia a strati: ogni corso copre il precedente, steli chiari e zone umide
          uv.y=vP.y*1.3; float y=uv.y*6.2+vnz(vec2(uv.x*9.,1.))*.16+vnz(vec2(uv.x*46.,3.))*.1,f=fract(y),r=h21(vec2(floor(y),3.)),k=1.-smoothstep(.04,.16,fw); float st=vnz(vec2(uv.x*78.,uv.y*5.+r*7.)),s2=vnz(vec2(uv.x*27.+r*9.,uv.y*2.4));
          vec3 t=mix(c,dot(c,vec3(.4,.42,.18))*vec3(1.1,1.,.82),.34); t*=(.62+.44*st)*(.82+.28*s2); c=mix(t*1.05,t*(.58+.5*smoothstep(0.,.3,f))*(.92+.16*r),k); c*=.72+.4*vnz(uv*1.9+vB*13.); bH=k*((1.-f)*.02+st*.008); }
        else if(M==5.){ // intonaco a calce: nuvolature, colature sotto la gronda, umidità in basso e qualche scrostatura sui mattoni
          float a=vnz(uv*2.6+vB*23.),b=vnz(uv*9.+4.),d=vnz(uv*41.),k=1.-smoothstep(.05,.17,fw*1.5); c*=mix(vec3(.94,.9,.86),vec3(1.05,1.04,1.),vB); c*=.8+.2*a+.13*b+.07*d;
          float co=vnz(vec2(uv.x*19.+3.,uv.y*1.3+vB*7.)); c*=1.-.17*smoothstep(.58,.95,co); c=mix(c,c*vec3(.66,.62,.53),bas*(.38+.55*b));
          float sc=smoothstep(.785,.81,vnz(uv*1.9+vB*41.+9.)*.72+b*.2+d*.08)*step(.3,hz)*step(.16,dot(diffuseColor.rgb,vec3(.33)))*step(diffuseColor.b*1.12,diffuseColor.r); if(sc>0.){ vec2 q=uv*vec2(7.4,20.); q.x+=mod(floor(q.y),2.)*.5; vec2 f=fract(q); float mo=smoothstep(0.,.08,f.x)*smoothstep(1.,.92,f.x)*smoothstep(0.,.17,f.y)*smoothstep(1.,.83,f.y);
            c=mix(c,mix(vec3(.4,.34,.27),vec3(.42,.17,.095)*(.75+.5*h21(floor(q))),mix(.7,mo,k)),sc*.9); bH=-.012*sc+k*mo*.006*sc; } bH+=k*(b*.006+d*.003); }
        else if(M==0.){ float a=vnz(uv*7.+vB*3.),d=vnz(uv*33.),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)); c*=.9+.1*a+.07*d;
          if(hz<.12&&c.b>c.r*1.7&&c.g>c.r){ float w=vnz(uv*8.+vec2(uT*.35,uT*.2))+.5*vnz(uv*19.-uT*.5); c*=.62+.42*w; c+=vec3(.1,.12,.13)*smoothstep(1.05,1.3,w); }
          else if(mn>mx*.5&&mx>.12){ c*=mix(1.,.8+.24*vnz(uv*vec2(5.,1.4)+vB*11.),.6*step(.3,hz)); c=mix(c,c*vec3(.72,.7,.62),bas*.6); if(hz<.12){ vec2 q=uv*3.3; q.x+=mod(floor(q.y),2.)*.5; vec2 f=abs(fract(q)-.5); float k=1.-smoothstep(.06,.2,fw*3.3); c*=mix(1.,(1.-.24*smoothstep(.455,.49,max(f.x,f.y)))*(.9+.16*h21(floor(q))),k); } } }
        ${o.anim||o.terr?'':`else if(M==9.){ c=mix(c,vec3(dot(c,vec3(.35,.5,.15))),.17)*(.9+.12*vnz(uv*26.)+.08*vnz(uv*vec2(60.,7.))); }`}
        else if(M==6.){ // vetri a rombi piombati, con il cielo che ci si specchia
          vec2 q=mat2(.707,.707,-.707,.707)*uv*34.; vec2 f=abs(fract(q)-.5); float k=1.-smoothstep(.006,.02,fw),pi=smoothstep(.43,.49,max(f.x,f.y)),r=h21(floor(q)+vB); c=mix(c,vec3(.2,.29,.36),.25+.4*vnz(uv*5.+vW*.3)); c*=.72+.6*r*k; c=mix(c,vec3(.05,.045,.04),pi*k*.75); }
        else if(M==7.){ c*=uCrop*(1.6+.7*vnz(vW*9.)); }
        else if(M==8.){ float r=h21(floor(vW*1.7)); vec3 au=mix(vec3(.55,.2,.03),vec3(.62,.36,.05),r); c=mix(c,au*(.6+c.g*2.),uAut*step(.25,r)); c*=.85+.3*vnz(vP.xz*8.+vP.y*9.); }
        else if(M==10.){ float a=vnz(vP.xz*17.+vec2(0.,uT*1.3)+vP.y*3.),b=vnz(vec2(uv.x*23.,uv.y*13.-uT*2.6)); c=mix(vec3(.5,.06,.01),mix(vec3(1.,.3,.03),vec3(1.,.74,.26),smoothstep(.45,.95,b)),smoothstep(.2,.62,a*.45+b*.55)); }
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
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      ${QUAL&&!o.terr&&!o.anim?`{ vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),R1=cross(dy,normal),R2=cross(normal,dx); float de=dot(dx,R1); vec3 gr=sign(de)*(dFdx(bH)*R1+dFdy(bH)*R2); if(abs(de)>1e-12) normal=normalize(abs(de)*normal-gr*.9); }`:''}`)
    .replace('#include <emissivemap_fragment>',`if(floor(vM+.5)==10.) totalEmissiveRadiance+=diffuseColor.rgb*1.15; if(floor(vM+.5)==6.) totalEmissiveRadiance+=vec3(.05,.04,.02)+vec3(.9,.5,.12)*uSnow*.55;`);
  };
  m.customProgramCacheKey=()=>'bc'+(o.anim?1:0)+(o.tint?1:0)+(o.terr?'t':'')+(QUAL?1:0);
  return m;
}

class Geo{
  constructor(){this.p=[];this.n=[];this.c=[];this.m=[];this.l=[];this.M=new THREE.Matrix4();this.st=[];this.limb=0;this.smoke=null;this.ao=1;this.b=[];this.base=[0,0,0,1]}
  push(x=0,y=0,z=0,ry=0,s=1,rx=0,rz=0){this.st.push(this.M.clone());
    const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(s,s,s));this.M.multiply(m);return this}
  pop(){this.M=this.st.pop();return this}
  // pezzo che ruota da solo: nel modello in gioco resta fuori e diventa una maglia a parte
  arma(k,x,y,z,r,fn,lim=9,rin=0){ARMI[k]||(ARMI[k]={f:fn,rin});if(!this.sola){this.push(x,y,z,r);fn(this);return this.pop()}const v=new THREE.Vector3(x,y,z).applyMatrix4(this.M),e=this.M.elements;this.armi.push([v.x,v.y,v.z,Math.atan2(e[8],e[10])+r,Math.hypot(e[8],e[9],e[10]),k,lim]);return this}
  tri(a,b,c,col,m=0){const sf=this.sf,Yl=sf&&[a[1],b[1],c[1]],e=this.M.elements,t=v=>[e[0]*v[0]+e[4]*v[1]+e[8]*v[2]+e[12],e[1]*v[0]+e[5]*v[1]+e[9]*v[2]+e[13],e[2]*v[0]+e[6]*v[1]+e[10]*v[2]+e[14]];
    a=t(a);b=t(b);c=t(c);const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;const k=lin(col);
    let vi=0;for(const v of[a,b,c]){this.p.push(v[0],v[1],v[2]);this.n.push(nx,ny,nz);const s=sf?lerp(sf[2],sf[3],clamp((Yl[vi++]-sf[0])/(sf[1]-sf[0]),0,1)):this.ao?lerp(.62,1,clamp(v[1]/.55,0,1)):1;this.c.push(k[0]*s,k[1]*s,k[2]*s);this.m.push(m);this.l.push(this.limb);if(this.an)this.b.push(...this.base)}}
  quad(a,b,c,d,col,m){this.tri(a,b,c,col,m);this.tri(a,c,d,col,m)}
  box(x,y,z,w,h,d,col,m=0,tw=1){if(this.lo&&Math.max(w,h,d)<.03)return this;const a=w/2,b=d/2,A=a*tw,D=b*tw,Y=y+h; // tw: rastremazione in alto
    const p=[[x-a,y,z-b],[x+a,y,z-b],[x+a,y,z+b],[x-a,y,z+b],[x-A,Y,z-D],[x+A,Y,z-D],[x+A,Y,z+D],[x-A,Y,z+D]];
    if(this.om&&tw===1&&h>.42&&(m===1||m===3||m===5)){const u=this.om;this.om=0;const k0=this.ao;this.ao=0;const V=[[y,Math.max(y,0)+.16,y<.1?.6:.97,1],[Math.max(y,0)+.16,Y-.15,1,1],[Y-.15,Y,1,.56]];for(const[l,t,f0,f1]of V){if(t-l<.01)continue;const q=[[x-a,l,z-b],[x+a,l,z-b],[x+a,l,z+b],[x-a,l,z+b]],U=q.map(v=>[v[0],t,v[2]]);for(let i=0;i<4;i++){const j=(i+1)%4;this.sf=[l,t,f0,f1];this.quad(q[j],q[i],U[i],U[j],col,m)}}this.sf=null;this.ao=k0;this.om=u;this.quad(p[7],p[6],p[5],p[4],col,m);return this}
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
    const pa=m===4,a=w/2,b=d/2,t=pa?.1:.055,A=a+ov,k=h/b,B2=b+ov,ye=-ov*k,R=m===2||m===4||m===3,gr=w>.45&&d>.45&&R&&!this.lo;
    this.tri([a,0,b],[a,0,-b],[a,h,0],wc,wm);this.tri([-a,0,-b],[-a,0,b],[-a,h,0],wc,wm);
    for(const s of[1,-1]){const e0=[-A*s,ye+t,B2*s],e1=[A*s,ye+t,B2*s],r1=[A*s,h+t,0],r0=[-A*s,h+t,0],dn=v=>[v[0],v[1]-t,v[2]],bo=pa?'#8f7542':'#5f432c';
      this.quad(e0,e1,r1,r0,col,m);this.quad(dn(e0),dn(e1),e1,e0,pa?bo:col,pa?4:0);this.quad(dn(e1),dn(r1),r1,e1,bo,pa?4:3);this.quad(dn(r0),dn(e0),e0,r0,bo,pa?4:3);this.quad(dn(e1),dn(e0),dn(r0),dn(r1),'#5a4130',3)}
    if(gr){if(m===2)this.fila(-A,h+t,0,A,h+t,0,col);else if(pa)for(let i=0,n=Math.round(A*2/.22);i<n;i++)this.box(-A+(i+.5)*A*2/n,h+t-.05,0,A*2/n-.015,.09,.2,i%2?'#a58a50':'#98803f',4,.55);else this.box(0,h+t-.02,0,A*2,.05,.08,'#5b432e',3)
      if(m===2)for(const s of[1,-1])this.coppiG(-A,ye+t,B2*s,A*2,s,0,col);}
    else this.box(0,h+t-.02,0,A*2,.05,.07,col,0);return this.pop()}
  // coppi del colmo e degli spigoli, posati uno sull'altro
  fila(x0,y0,z0,x1,y1,z1,col){if(this.li){this.seg([x0,y0,z0],[x1,y1,z1],.042,.042,/^#(5|6|7|8)/.test(col)?col:'#a85f42',0,4);return}const L=Math.hypot(x1-x0,y1-y0,z1-z0),n=Math.max(2,Math.round(L/.18)),C=['#b5694a','#a4583b','#c07f5a','#96503a'];const mix=/^#(7|8|9|6|5)/.test(col)&&!/^#9|^#a/.test(col);for(let i=0;i<n;i++){const f=i/n,g=Math.min(1,(i+1.12)/n),p=q=>[x0+(x1-x0)*q,y0+(y1-y0)*q,z0+(z1-z0)*q];this.seg(p(f),p(g),.046,.036,mix?col:C[(i*7+Math.round(L*9))%4],0,5)}}
  // bocche dei coppi in gronda: ax 0 lungo x, 1 lungo z; s = verso esterno
  coppiG(x,y,z,L,s,ax,col){if(this.li)return;const n=Math.max(3,Math.round(L/.1)),r=L/n*.46,C=['#b5694a','#a4583b','#c07f5a','#96503a'];for(let i=0;i<n;i++){const c=x+(i+.5)*L/n,o=.012*s,A=ax?[z+o,y-.012,c-r]:[c-r,y-.012,z+o],B=ax?[z+o,y-.012,c+r]:[c+r,y-.012,z+o],T=ax?[z+o,y+.024,c]:[c,y+.024,z+o],K=ax?[z-o*3,y+.04,c]:[c,y+.04,z-o*3],q=C[(i*5+Math.round(L*7))%4],f=(s>0)!==!!ax;f?this.tri(A,B,T,'#4a2a1c',0):this.tri(B,A,T,'#4a2a1c',0);f?this.tri(A,T,K,q,0):this.tri(T,A,K,q,0);f?this.tri(T,B,K,q,0):this.tri(B,T,K,q,0)}}
  hip(x,y,z,w,h,d,col,m,ov=.08){const a=w/2+ov,b=d/2+ov;const r=Math.max(0,a-b),q=Math.max(0,b-a),R=[x+r,y+h,z+q],L=[x-r,y+h,z-q];const c=[[x-a,y,z-b],[x+a,y,z-b],[x+a,y,z+b],[x-a,y,z+b]];
    if(a>=b){this.quad(c[3],c[2],R,L,col,m);this.quad(c[1],c[0],L,R,col,m);this.tri(c[2],c[1],R,col,m);this.tri(c[0],c[3],L,col,m)}
    else{this.quad(c[2],c[1],L,R,col,m);this.quad(c[0],c[3],R,L,col,m);this.tri(c[3],c[2],R,col,m);this.tri(c[1],c[0],L,col,m)}
    if(m===2&&w>.5&&d>.5&&h>.08&&!this.lo){const u='#5a4130';for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4],P=[p[0],y-.045,p[2]],Q=[q[0],y-.045,q[2]];this.quad(p,q,Q,P,'#6a4a33',3)}this.quad([x-a,y-.045,z-b],[x+a,y-.045,z-b],[x+a,y-.045,z+b],[x-a,y-.045,z+b],u,3);
      this.coppiG(x-a,y,z+b,a*2,1,0,col);this.coppiG(x-a,y,z-b,a*2,-1,0,col);this.coppiG(z-b,y,x+a,b*2,1,1,col);this.coppiG(z-b,y,x-a,b*2,-1,1,col);
      for(const[p,q]of a>=b?[[c[0],L],[c[3],L],[c[1],R],[c[2],R]]:[[c[0],L],[c[1],L],[c[2],R],[c[3],R]])this.fila(q[0],q[1]+.012,q[2],p[0],p[1]+.012,p[2],col);
      if(Math.hypot(R[0]-L[0],R[2]-L[2])>.08)this.fila(L[0],L[1]+.012,L[2],R[0],R[1]+.012,R[2],col);}
    return this}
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
