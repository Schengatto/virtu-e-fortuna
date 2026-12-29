// Riserve di pesca: banchi di pesci vicino alle coste. Un capanno pesca solo nella riserva che raggiunge in barca, e ognuna regge quattro pescatori.
const PES_MAX=4, PES_R=13;
function genPesca(){const L=W.pes=[],g=seaGrid(),C=20,n=Math.ceil(N/C),R=rng((W.seed^0x2f6e2b1)>>>0),D=Array.from({length:16},(_,i)=>[Math.cos(i*.3927),Math.sin(i*.3927)]),mare=(x,z)=>{x=Math.floor(x);z=Math.floor(z);return inb(x,z)&&g[z*N+x]&&!W.T[z*N+x]&&!W.riv[z*N+x]},terra=(x,z)=>{x=Math.floor(x);z=Math.floor(z);return inb(x,z)&&W.T[z*N+x]>0},cel=new Map();
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)for(let t=0;t<9;t++){const x=(i+R())*C,z=(j+R())*C;if(x<8||z<8||x>N-8||z>N-8||!mare(x,z))continue;if(!D.every(([a,b])=>mare(x+a*3,z+b*3)))continue;let d=99;for(const[a,b]of D)for(let q=4;q<10&&q<d;q++)if(terra(x+a*q,z+b*q))d=q;if(d>9)continue;let ok=1;for(let v=-1;v<2&&ok;v++)for(let u=-1;u<2;u++){const e=cel.get((j+v)*n+i+u);if(e&&Math.hypot(e[0]-x,e[1]-z)<13){ok=0;break}}if(!ok)continue;const e=[Math.floor(x)+.5,Math.floor(z)+.5];cel.set(j*n+i,e);L.push(e);break}}
{const G0=genWorld;genWorld=function(...a){const r=G0.apply(this,a);genPesca();return r}}
const pesN=i=>S.b.reduce((n,b)=>n+(b.t==='fisher'&&b.pe===i&&!b.dead?1:0),0);
// il punto da cui parte la barca, davanti al molo
const pesMolo=(x,z,r)=>{const[a,c]=dirV[r];return[x+1+a*2.1,z+1+c*2.1]};
const pesRotta=(p,e)=>{for(let i=0;i<=10;i++){const t=i/10,x=Math.floor(lerp(p[0],e[0],t)),z=Math.floor(lerp(p[1],e[1],t));if(!inb(x,z)||(W.T[ix(x,z)]!==0&&t>.12)||W.riv[ix(x,z)])return 0}return 1};
// riserva raggiungibile più vicina: [indice, posto libero?]
function pesTrova(x,z,r,io){const p=pesMolo(x,z,r),L=[];(W.pes||[]).forEach((e,i)=>{const d=Math.abs(e[0]-p[0])>PES_R||Math.abs(e[1]-p[1])>PES_R?99:Math.hypot(e[0]-p[0],e[1]-p[1]);if(d<=PES_R)L.push([d,i])});L.sort((a,b)=>a[0]-b[0]);let pieno=-1;for(const[,i]of L){if(!pesRotta(p,W.pes[i]))continue;if(pesN(i)-(io&&io.pe===i?1:0)<PES_MAX)return[i,1];if(pieno<0)pieno=i}return[pieno,0]}
const pesNo=(x,z,r)=>{const q=pesTrova(x,z,r);return q[1]?'':q[0]<0?'qui vicino non c’è nessuna riserva di pesca':'la riserva vicina ha già '+PES_MAX+' capanni di pescatori'};
function pesAssegna(b){if(b.o||S.demo)return;const q=pesTrova(b.x,b.z,b.r,b);b.pe=q[1]?q[0]:-1}
// partite di prima delle riserve: i capanni già costruiti ricevono un banco davanti al molo
function pesLoad(d){S.pex=[];for(const e of Array.isArray(d.pex)?d.pex:[])if(Array.isArray(e)&&e.length===2&&e.every(Number.isFinite)){W.pes.push(e);S.pex.push(e)}}
function pesVecchi(d){for(const b of S.b){if(b.t!=='fisher')continue;pesAssegna(b);if(b.pe<0&&d.pex===undefined){const[a,c]=dirV[b.r],p=pesMolo(b.x,b.z,b.r);let e=null;for(let q=7;q>1&&!e;q--)for(const s of[0,2,-2,4,-4]){const f=[Math.floor(p[0]+a*q+c*s)+.5,Math.floor(p[1]+c*q+a*s)+.5];if(pesRotta(p,f)){e=f;break}}if(!e)e=[p[0]+a,p[1]+c];W.pes.push(e);S.pex.push(e);b.pe=W.pes.length-1}}}
// il viaggio più lungo si recupera con meno attesa in mare, così la resa non dipende dalla distanza
const PES_V=1.3, pesDist=b=>{const e=W.pes[b.pe],h=doorOf(b);return Math.hypot(e[0]-h[0],e[1]-h[1])};
const pesAttesa=b=>b.pe>=0?Math.max(3,12-(2*pesDist(b)/PES_V-11.2)):12;
function pesPunto(b){const e=W.pes[b.pe];for(let i=0;i<8;i++){const a=Math.random()*6.283,q=.5+Math.random()*1.7,x=e[0]+Math.cos(a)*q,z=e[1]+Math.sin(a)*q;if(hAt(x,z)<-.12)return[x,z]}return[e[0],e[1]]}
// ---- disegno: pesci che girano, uno che salta, gabbiani e quattro boe
UM.pesci=g=>{g.ao=0;for(let i=0;i<9;i++){const a=i*.698+(i%2)*.2,r=1.05+(i%3)*.42;g.push(Math.cos(a)*r,0,Math.sin(a)*r,-a+(i%2?.25:-.1));const c=i%3?'#1b4d66':'#2c6d86';g.box(0,0,0,.1,.012,.3,c,9,.5);g.tri([-.02,.013,-.13],[.09,.013,-.27],[-.09,.013,-.27],c,9);g.pop()}};
UM.guizzo=g=>{g.ao=0;g.ball(0,0,0,.05,.075,.17,'#a9c3cf',0,7,5);g.tri([0,0,-.13],[0,.1,-.27],[0,-.1,-.27],'#7f9fae',9);g.tri([0,-.1,-.27],[0,.1,-.27],[0,0,-.13],'#7f9fae',9)};
UM.gabb=g=>{g.ao=0;g.ball(0,0,0,.05,.045,.13,'#f6f4ee',0,6,4);g.ball(0,.02,.13,.035,.035,.04,'#f6f4ee',0,6,4);for(const s of[-1,1]){g.quad([0,.02,.05],[s*.24,.08,.03],[s*.22,.08,-.05],[0,.02,-.06],'#e9ecee',9);g.quad([0,.02,-.06],[s*.22,.08,-.05],[s*.24,.08,.03],[0,.02,.05],'#e9ecee',9);g.quad([s*.24,.08,.03],[s*.46,.03,-.08],[s*.42,.03,-.11],[s*.22,.08,-.05],'#59636b',9);g.quad([s*.22,.08,-.05],[s*.42,.03,-.11],[s*.46,.03,-.08],[s*.24,.08,.03],'#59636b',9)}};
UM.boa=g=>{g.ao=0;g.cyl(0,-.1,0,.1,.13,.13,9,'#c8392a',3);g.cyl(0,.03,0,.13,.06,.1,9,'#f3ead2',3);g.cyl(0,.13,0,.012,.012,.22,4,P.wd2,3);g.tri([0,.35,0],[0,.24,0],[.14,.3,0],'#c8392a',9);g.tri([.14,.3,0],[0,.24,0],[0,.35,0],'#c8392a',9)};
function drawPesca(T){if(!S||S.demo)return;(W.pes||[]).forEach((e,i)=>{if(!vicino(e[0],e[1],CAM.sd>60?95:62)||CAM.sd>85)return;const[x,z]=e,o=i*1.7;putU('pesci',x,.035,z,-T*.32-o,0,0,0,1);putU('pesci',x,.03,z,T*.22+o,0,0,0,.62);
  for(let k=0;k<4;k++){const a=k*1.571+.4+o;putU('boa',x+Math.cos(a)*3.1,.03+Math.sin(T*1.7+k+o)*.03,z+Math.sin(a)*3.1,a,0,0,0,1)}
  const s=(T*.45+o)%3;if(s<1){const a=Math.floor(T*.15+o)*2.4,q=1.2;putU('guizzo',x+Math.cos(a)*q+Math.sin(a)*(s-.5)*1.1,Math.sin(s*Math.PI)*.5-.02,z+Math.sin(a)*q-Math.cos(a)*(s-.5)*1.1,Math.PI-a,0,0,0,1,(s-.5)*2.2)}
  for(let k=0;k<2;k++){const a=T*(.35+k*.12)+o+k*3;putU('gabb',x+Math.cos(a)*(1.9+k*.7),1.9+k*.5+Math.sin(T+k)*.12,z+Math.sin(a)*(1.9+k*.7),-a,0,0,0,1)}})}
{const D0=drawTags;drawTags=function(c){D0(c);if(!S.founded||S.demo)return;const f=UI.sel?.t==='fisher'&&!UI.sel.o?UI.sel:null;if(UI.mode!=='fisher'&&!f&&!icoOn())return;
  (W.pes||[]).forEach((e,i)=>{if(!vicino(e[0],e[1],90)||(f&&UI.mode!=='fisher'&&f.pe!==i&&!icoOn()))return;const s=scr(e[0],.5,e[1]);if(!s||s[0]<-40||s[0]>VW+40||s[1]<-20||s[1]>VH+30)return;const n=pesN(i),t=n+' su '+PES_MAX,pien=n>=PES_MAX;
    if(f&&f.pe===i){const a=scr(...(p=>[p[0],.1,p[1]])(pesMolo(f.x,f.z,f.r)));if(a){c.save();c.setLineDash([9,7]);c.lineDashOffset=-performance.now()*.02;c.lineWidth=3;c.strokeStyle='#ffe27a';c.beginPath();c.moveTo(...a);c.lineTo(...s);c.stroke();c.restore()}}
    c.font='700 15px "Alegreya Sans",sans-serif';const w=c.measureText(t).width+34,x=s[0]-w/2,y=s[1]-30;c.fillStyle=pien?'#7d2413ee':'#173f55ee';c.beginPath();c.roundRect?c.roundRect(x,y,w,25,12):c.rect(x,y,w,25);c.fill();c.drawImage(rico('fish').c,x+5,y+2,21,21);c.fillStyle='#fff6df';c.fillText(t,x+28,y+17.500)})}}
{const P0=UI.p_b;UI.p_b=function(){let h=P0.call(this);const b=this.sel;if(!b||b.o||b.t!=='fisher'||b.site&&!b.site.up)return h;const n=b.pe>=0?pesN(b.pe):0;return h.replace('<h3>Lavoratori</h3>',()=>`<h3>Riserva di pesca</h3>${b.pe>=0?`<div class="need">${ic('fish')}<span>Pescatori nella riserva${pc(n/PES_MAX,n>=PES_MAX?'r':'g')}</span><b>${n} su ${PES_MAX}</b></div>`:'<p class="warn">Nessuna riserva libera nelle vicinanze.</p>'}<h3>Lavoratori</h3>`)}}
