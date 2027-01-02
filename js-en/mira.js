'use strict';
// ARMI CHE MIRANO: baliste, cannoni, colubrine e balestroni sono pezzi a sé e ruotano verso il bersaglio
const ARMI={},MIRA_V=2.2,MIRA_T=new Set(['ballista','battery']),BOCCA={ballista:.8,battery:.8,bastion:1.25,fortezza:1.2};
function armiSu(m,geo,mat){const L=[];for(const q of geo.armi||[]){const[x,y,z,r,s,k,lim]=q;const w=new THREE.Mesh(ARMI[k].g||(ARMI[k].g=(()=>{const g=new Geo();g.ao=0;ARMI[k].f(g);return g.build()})()),mat);w.castShadow=w.receiveShadow=mat===mat3;w.position.set(x,y,z);w.rotation.y=r;w.scale.setScalar(s);w.userData.a={x,z,r,lim,s,rin:ARMI[k].rin||0};m.add(w);L.push(w)}return L}
{const M0=meshOf;meshOf=function(b){M0(b);b.arL=b.m&&b.m.geometry.armi?.length?armiSu(b.m,b.m.geometry,mat3):null}}
function mira(b,u){b.mira=u;b.miT=S.time}
// le armi girevoli tirano solo quando sono puntate; mai più di un secondo e mezzo di attesa
function miraAtt(b){if(!MIRA_T.has(b.t)||!b.arL||b.pron){b.attT=0;return 0}if(!b.attT){b.attT=S.time||.01;return 1}if(S.time-b.attT>1.5){b.attT=0;return 0}return 1}
function boccaDi(b,u){const r=BOCCA[b.t];if(!r)return[bcx(b),bcz(b)];const a=Math.atan2(u.x-bcx(b),u.z-bcz(b));return[bcx(b)+Math.sin(a)*r,bcz(b)+Math.cos(a)*r]}
const angN=a=>{a%=6.28319;return a>Math.PI?a-6.28319:a<-Math.PI?a+6.28319:a};
function miraGira(L,dt,riv){for(const b of L){if(!b.arL||!b.m||b.grow<1)continue;let u=b.mira;
  if(u&&(u.dead||S.time-b.miT>5||S.time<b.miT))u=b.mira=null;
  if((b.mcT=(b.mcT||0)-dt)<=0){b.mcT=.35;const d=B[b.t],E=riv?(S.war[b.o-2]?S.u:null):S.foe;if(d.rng&&E&&E.length){const n=nearest({x:bcx(b),z:bcz(b)},E,d.rng[b.l]*(u?1:1.25));if(n&&(!u||Math.hypot(u.x-bcx(b),u.z-bcz(b))>d.rng[b.l]))mira(b,u=n);else if(u&&n)b.miT=S.time}}
  const R=b.m.rotation.y,c=Math.cos(R),s=Math.sin(R),sp=S.time-(b.spT||-9);let e=9;
  for(const w of b.arL){const a=w.userData.a,x=bcx(b)+a.x*c+a.z*s,z=bcz(b)-a.x*s+a.z*c;let t=a.r;if(u){const v=angN(Math.atan2(u.x-x,u.z-z)-R-a.r);if(Math.abs(v)<=a.lim)t=a.r+v}
   const d=angN(t-w.rotation.y);w.rotation.y+=clamp(d,-MIRA_V*dt,MIRA_V*dt);if(u)e=Math.min(e,Math.abs(d));const k=a.rin&&sp>=0&&sp<.7?a.rin*a.s*(sp<.08?sp/.08:1-(sp-.08)/.62):0;w.position.x=a.x-Math.sin(w.rotation.y)*k;w.position.z=a.z-Math.cos(w.rotation.y)*k}
  b.pron=e<.2}}
{const D0=drawGuerra;drawGuerra=function(dt,T){D0(dt,T);if(!PLAY||!SPD)return;const d=Math.min(.2,dt*SPD);miraGira(S.b,d,0);if(S.rv)for(const r of S.rv)if(r.b)miraGira(r.b,d,1)}}
