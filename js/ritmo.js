'use strict';
// RITMO: limite ai fotogrammi al secondo. 60 se non si sceglie altro, 30 per scaldare e consumare meno, 0 = quanti ne regge lo schermo
const Ritmo={cap:60,nx:0,u:0,h:0,
 // vero se questo giro dello schermo va disegnato: si sceglie sempre quello più vicino al momento giusto, così il passo resta regolare
 passa(t){const g=Math.min(50,t-this.u);this.u=t;if(g>0)this.h=this.h?this.h+(g-this.h)*.08:g;if(!this.cap)return true;const p=1000/this.cap;
  if(this.h>p*.92)return true;
  if(t<this.nx-this.h/2)return false;this.nx+=p;if(t-this.nx>p||this.nx-t>p*1.6)this.nx=t+p;return true},
 set(v){this.cap=[30,60,0].includes(+v)?+v:60;this.nx=0;try{localStorage.setItem('bc_fps',this.cap)}catch(e){}}};
try{const v=localStorage.getItem('bc_fps');if(v!==null&&['30','60','0'].includes(v))Ritmo.cap=+v}catch(e){}
UI.acts.fps=d=>{Ritmo.set(d.v);pfS=pfN=pfP=0;sfx('click');for(const b of $('modal').querySelectorAll('[data-a="fps"]')){const o=+b.dataset.v===Ritmo.cap;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)}};
{const M0=UI.menu;UI.menu=function(){M0.call(this);const b=$('modal').querySelector('[data-a="qual"]');if(!b)return;const r=document.createElement('div');r.className='fps';
 r.innerHTML=`<span id="fpsl">Fotogrammi al secondo<small>Con 30 il dispositivo scalda e consuma meno</small></span><div class="seg" role="group" aria-labelledby="fpsl">${[[30,'30'],[60,'60'],[0,'Senza limite']].map(([v,n])=>`<button data-a="fps" data-v="${v}" aria-pressed="${Ritmo.cap===v}" class="${Ritmo.cap===v?'on':''}">${n}</button>`).join('')}</div>`;b.after(r)}}
