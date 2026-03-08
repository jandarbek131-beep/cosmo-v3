/* ========================================
   COSMOS V3 — script.js
   Full Interactive Engine
======================================== */
'use strict';

/* -- SEARCH DATABASE -- */
const DB = [
  {cat:'SAYYORA',name:'Merkuriy',desc:'Quyosh sistemasining eng kichik va birinchi sayyorasi.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercury_in_true_color.jpg/400px-Mercury_in_true_color.jpg',href:'planets.html',tags:'merkuriy mercury birinchi kichik'},
  {cat:'SAYYORA',name:'Venera',desc:'Eng issiq sayyora. Harorati 464°C. Ikkinchi sayyora.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Venus-real_color.jpg/400px-Venus-real_color.jpg',href:'planets.html',tags:'venera venus issiq ikkinchi'},
  {cat:'SAYYORA',name:'Yer',desc:'Hayot mavjud yagona sayyora. 71% yuzasi suv.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/400px-The_Earth_seen_from_Apollo_17.jpg',href:'planets.html',tags:'yer earth hayot uchinchi suv'},
  {cat:'SAYYORA',name:'Mars',desc:'Qizil sayyora. NASA roverlari izlanmoqda.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/400px-OSIRIS_Mars_true_color.jpg',href:'planets.html',tags:'mars qizil tortinchi rover'},
  {cat:'SAYYORA',name:'Yupiter',desc:'Eng katta sayyora. 95 ta oyi bor.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Jupiter_in_true_color.jpg/250px-Jupiter_in_true_color.jpg',href:'planets.html',tags:'yupiter jupiter katta beshinchi gaz'},
  {cat:'SAYYORA',name:'Saturn',desc:'Halqalari bilan mashhur. 146 ta oyi bor.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/400px-Saturn_during_Equinox.jpg',href:'planets.html',tags:'saturn halqa oltinchi gaz'},
  {cat:'SAYYORA',name:'Uran',desc:'Muz gigant. O\'qi 98 gradus qiyalgan.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/400px-Uranus2.jpg',href:'planets.html',tags:'uran uranus muz ettinchi'},
  {cat:'SAYYORA',name:'Neptun',desc:'Eng uzoq sayyora. Eng kuchli shamollari.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg/400px-Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg',href:'planets.html',tags:'neptun sakkizinchi muz'},
  {cat:'ASTRONAVT',name:'Neil Armstrong',desc:'Oyga birinchi qadam qo\'ygan inson. Apollo 11.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Neil_Armstrong_pose.jpg/400px-Neil_Armstrong_pose.jpg',href:'astronauts.html',tags:'neil armstrong oy birinchi apollo'},
  {cat:'ASTRONAVT',name:'Yuri Gagarin',desc:'Kosmosga chiqqan birinchi inson. 1961.',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnaAp21lg-hyOvyvZ43qE_d328nDRmegB_-w&s.jpg',href:'astronauts.html',tags:'gagarin yuri birinchi vostok'},
  {cat:'ASTRONAVT',name:'Valentina Tereshkova',desc:'Kosmosga chiqqan birinchi ayol astronavt.',img:'https://upload.wikimedia.org/wikipedia/commons/c/c3/RIAN_archive_612748_Valentina_Tereshkova_%28cropped%29.jpg',href:'astronauts.html',tags:'valentina tereshkova ayol birinchi'},
  {cat:'ASTRONAVT',name:'Buzz Aldrin',desc:'Oyda ikkinchi qadam. Apollo 11 missiyasi.',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Buzz_Aldrin.jpg/400px-Buzz_Aldrin.jpg',href:'astronauts.html',tags:'buzz aldrin oy apollo'},
  {cat:'SAHIFA',name:'Galereya',desc:'NASA va Hubble teleskopining kosmik suratlari.',img:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400',href:'gallery.html',tags:'galereya rasm surat kosmik'},
  {cat:'SAHIFA',name:'Aloqa',desc:'Bizga savol yuboring yoki hamkorlik qiling.',img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',href:'contact.html',tags:'aloqa savol xabar contact'},
];

/* -- LOADER -- */
const ldr = document.getElementById('ldr');
if (ldr) {
  const fill = ldr.querySelector('.ldr-fill');
  const pct  = ldr.querySelector('.ldr-pct');
  const stat = ldr.querySelector('.ldr-status');
  const msgs = ['TIZIM YUKLASH','SAYYORALAR SOZLASH','ASTRONAVTLAR YUKLANMOQDA','SIGNAL IZLANMOQDA','TAYYOR'];
  let p=0, si=0, targets=[22,48,70,90,100];
  const iv = setInterval(()=>{
    p = Math.min(p + Math.random()*4+1, targets[si]);
    if(fill) fill.style.width = p+'%';
    if(pct)  pct.textContent  = Math.round(p)+'%';
    if(stat) stat.textContent = msgs[si]||msgs[4];
    if(p >= targets[si]) si++;
    if(p >= 100){ clearInterval(iv); setTimeout(()=>ldr.classList.add('done'),400); }
  }, 38);
}

/* -- CURSOR -- */
const cur  = document.getElementById('cur');
const curR = document.getElementById('cur-ring');
let mx=0, my=0, rx=0, ry=0;
document.addEventListener('mousemove', e=>{
  mx=e.clientX; my=e.clientY;
  if(cur){ cur.style.left=e.clientX+'px'; cur.style.top=e.clientY+'px'; }
});
(function tick(){ rx+=(mx-rx)*.1; ry+=(my-ry)*.1; if(curR){curR.style.left=rx+'px';curR.style.top=ry+'px';} requestAnimationFrame(tick); })();
document.querySelectorAll('a,button,.pc,.ast-card,.gi,.disc-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>curR&&curR.classList.add('big'));
  el.addEventListener('mouseleave',()=>curR&&curR.classList.remove('big'));
});

/* -- STARFIELD -- */
const sc = document.getElementById('stars-c');
if(sc){
  const ctx=sc.getContext('2d');
  let W,H,stars=[],nebs=[];
  const resize=()=>{
    W=sc.width=innerWidth; H=sc.height=innerHeight;
    stars=Array.from({length:360},()=>({
      x:Math.random()*W,y:Math.random()*H,
      r:Math.pow(Math.random(),3)*1.8+.15,
      a:Math.random()*.7+.15,sp:Math.random()*.12+.015,
      tw:Math.random()*Math.PI*2,tws:Math.random()*.013+.003,
      hue:Math.random()>.93?(Math.random()>.5?'#ffc72c':'#ff8800'):null
    }));
    nebs=Array.from({length:5},()=>({
      x:Math.random()*W,y:Math.random()*H,
      rx:Math.random()*240+100,ry:Math.random()*160+70,
      c:['rgba(232,0,45,','rgba(180,0,34,','rgba(255,136,0,','rgba(100,0,20,'][~~(Math.random()*4)],
      a:Math.random()*.05+.01,dx:(Math.random()-.5)*.07,dy:(Math.random()-.5)*.05
    }));
  };
  const draw=()=>{
    ctx.clearRect(0,0,W,H);
    nebs.forEach(n=>{
      n.x+=n.dx;n.y+=n.dy;
      if(n.x<-200)n.x=W+100;if(n.x>W+200)n.x=-100;
      if(n.y<-200)n.y=H+100;if(n.y>H+200)n.y=-100;
      const g=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.rx);
      g.addColorStop(0,n.c+n.a+')');g.addColorStop(1,n.c+'0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(n.x,n.y,n.rx,n.ry,0,0,Math.PI*2);ctx.fill();
    });
    stars.forEach(s=>{
      s.tw+=s.tws;s.y+=s.sp;if(s.y>H){s.y=0;s.x=Math.random()*W;}
      const al=s.a*(.5+.5*Math.sin(s.tw));
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=s.hue||`rgba(240,220,255,${al})`;ctx.fill();
      if(s.r>1.1){
        const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*5);
        g.addColorStop(0,`rgba(232,100,50,${al*.22})`);g.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,s.r*5,0,Math.PI*2);ctx.fill();
      }
    });
    requestAnimationFrame(draw);
  };
  resize();draw();window.addEventListener('resize',resize);
}

/* -- SHOOTING STARS -- */
const sss=document.createElement('style');
sss.textContent='.sh{position:fixed;pointer-events:none;z-index:1}.sh::after{content:"";position:absolute;top:0;right:0;width:80px;height:1px;background:linear-gradient(to left,rgba(232,0,45,.9),transparent)}@keyframes shA{0%{transform:translate(0,0);opacity:1}100%{transform:translate(250px,250px);opacity:0}}';
document.head.appendChild(sss);
setInterval(()=>{
  const s=document.createElement('div');s.className='sh';
  const d=.6+Math.random()*.7;
  s.style.cssText=`left:${Math.random()*65}%;top:${Math.random()*45}%;width:3px;height:3px;border-radius:50%;background:#e8002d;box-shadow:0 0 6px #e8002d;animation:shA ${d}s linear forwards;`;
  document.body.appendChild(s);setTimeout(()=>s.remove(),d*1000+100);
},2800+Math.random()*2400);

/* -- NAV -- */
const nav=document.getElementById('nav');
const prog=document.getElementById('prog');
window.addEventListener('scroll',()=>{
  if(nav) nav.classList.toggle('stuck',scrollY>30);
  if(prog) prog.style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight)||0})`;
},{passive:true});
const pg=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===pg)a.classList.add('on');});
const ham=document.querySelector('.ham'),nl=document.querySelector('.nav-links');
if(ham){
  ham.addEventListener('click',()=>{
    nl.classList.toggle('open');
    const sp=ham.querySelectorAll('span');
    nl.classList.contains('open')?(sp[0].style.transform='rotate(45deg) translate(5px,5px)',sp[1].style.opacity='0',sp[2].style.transform='rotate(-45deg) translate(5px,-5px)'):sp.forEach(s=>{s.style.transform='';s.style.opacity='';});
  });
}

/* -- SCROLL REVEAL -- */
const sro=new IntersectionObserver(es=>{
  es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('on'),i*70);sro.unobserve(e.target);}});
},{threshold:.07});
document.querySelectorAll('.sr').forEach(el=>sro.observe(el));

/* -- COUNTERS -- */
document.querySelectorAll('[data-n]').forEach(el=>{
  new IntersectionObserver(([e])=>{
    if(!e.isIntersecting)return;
    const t=parseFloat(el.dataset.n),suf=el.dataset.s||'',dec=+(el.dataset.d||0),dur=2200,st=performance.now();
    (function r(now){const p=Math.min((now-st)/dur,1),ea=1-Math.pow(1-p,4),v=t*ea;el.textContent=(dec?v.toFixed(dec):Math.round(v))+suf;p<1&&requestAnimationFrame(r);})(st);
  },{threshold:.5}).observe(el);
});

/* -- LIGHTBOX -- */
const lb=document.getElementById('lb'),lbI=document.getElementById('lb-img'),lbC=document.getElementById('lb-cap');
window.openLB=(src,cap)=>{if(!lb||!lbI)return;lbI.src=src;if(lbC)lbC.textContent=cap||'';lb.classList.add('on');document.body.style.overflow='hidden';};
const cLB=()=>{if(lb){lb.classList.remove('on');document.body.style.overflow='';}};
const lbx=document.getElementById('lb-x');if(lbx)lbx.addEventListener('click',cLB);
if(lb)lb.addEventListener('click',e=>{if(e.target===lb)cLB();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')cLB();});

/* -- FORM -- */
const frm=document.getElementById('cform');
if(frm){
  frm.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=frm.querySelector('.fsub'),orig=btn.textContent;
    btn.textContent='YUBORILMOQDA...';btn.style.background='rgba(232,0,45,.5)';
    setTimeout(()=>{
      btn.textContent='- MUVAFFAQIYATLI YUBORILDI';btn.style.background='rgba(127,255,0,.2)';btn.style.color='var(--lime)';
      const suc=document.getElementById('fsuc');if(suc)suc.style.display='block';
      frm.reset();
      setTimeout(()=>{btn.textContent=orig;btn.style.background='';btn.style.color='';if(suc)suc.style.display='none';},4000);
    },1800);
  });
}

/* -- FAQ -- */
document.querySelectorAll('.fq-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const it=btn.closest('.fq'),was=it.classList.contains('open');
    document.querySelectorAll('.fq').forEach(q=>q.classList.remove('open'));
    if(!was)it.classList.add('open');
  });
});

/* -- BACK TO TOP -- */
const btt=document.getElementById('btt');
if(btt){window.addEventListener('scroll',()=>btt.classList.toggle('show',scrollY>600),{passive:true});btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}

/* -- CLOCK -- */
const clk=document.getElementById('clk');
if(clk){const u=()=>{const n=new Date(),p=v=>String(v).padStart(2,'0');clk.innerHTML=`${n.getUTCFullYear()}.${p(n.getUTCMonth()+1)}.${p(n.getUTCDate())}<br/>${p(n.getHours())}:${p(n.getMinutes())}:${p(n.getSeconds())}`;};u();setInterval(u,1000);}

/* -- SOUND -- */
const snd=document.getElementById('snd');
let actx=null,playing=false;
if(snd){
  snd.addEventListener('click',()=>{
    if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();
    if(playing){actx.suspend();playing=false;snd.innerHTML='??';return;}
    actx.resume();
    if(!snd._init){
      const o1=actx.createOscillator(),o2=actx.createOscillator(),g1=actx.createGain(),fl=actx.createBiquadFilter();
      o1.type='sine';o1.frequency.value=50;o2.type='sine';o2.frequency.value=75;
      g1.gain.value=.03;fl.type='lowpass';fl.frequency.value=280;
      const lfo=actx.createOscillator(),lg=actx.createGain();
      lfo.frequency.value=.05;lg.gain.value=5;lfo.connect(lg);lg.connect(o1.frequency);
      o1.connect(g1);o2.connect(g1);g1.connect(fl);fl.connect(actx.destination);
      o1.start();o2.start();lfo.start();snd._init=true;
    }
    playing=true;snd.innerHTML='??';snd.style.borderColor='rgba(232,0,45,.6)';
  });
}

/* -- PAGE TRANSITION -- */
const pto=document.createElement('div');
pto.style.cssText='position:fixed;inset:0;z-index:99000;background:#060408;pointer-events:none;opacity:0;transition:opacity .4s;';
document.body.appendChild(pto);
document.querySelectorAll('a[href]').forEach(a=>{
  const h=a.getAttribute('href');
  if(!h||h.startsWith('#')||h.startsWith('http')||h.startsWith('mailto'))return;
  a.addEventListener('click',e=>{e.preventDefault();pto.style.pointerEvents='all';pto.style.opacity='1';setTimeout(()=>location.href=h,420);});
});

/* -- CARD TILT -- */
document.querySelectorAll('.pc,.ast-card,.disc-item').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect();
    const rx2=((e.clientY-r.top-r.height/2)/r.height)*-6;
    const ry2=((e.clientX-r.left-r.width/2)/r.width)*6;
    c.style.transform=`perspective(1000px) rotateX(${rx2}deg) rotateY(${ry2}deg) scale3d(1.015,1.015,1.015)`;
    c.style.transition='transform .08s';
  });
  c.addEventListener('mouseleave',()=>{c.style.transform='';c.style.transition='transform .6s cubic-bezier(.25,.46,.45,.94)';});
});

/* -- CLICK FX -- */
const cst=document.createElement('style');
cst.textContent='@keyframes crSp{0%{opacity:.9;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(4)}}@keyframes crRp{to{width:55px;height:55px;opacity:0}}';
document.head.appendChild(cst);
document.addEventListener('click',e=>{
  if(e.target.closest('#lb')||e.target.closest('nav')||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;
  const sp=document.createElement('div');
  sp.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:6px;height:6px;border-radius:50%;background:#e8002d;box-shadow:0 0 10px #e8002d;pointer-events:none;z-index:9990;transform:translate(-50%,-50%);animation:crSp .5s ease-out forwards;`;
  document.body.appendChild(sp);
  for(let i=0;i<3;i++){
    const r=document.createElement('div');
    r.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:8px;height:8px;border-radius:50%;border:1px solid rgba(232,0,45,${.6-i*.15});pointer-events:none;z-index:9989;transform:translate(-50%,-50%);animation:crRp .7s ease-out ${i*.1}s forwards;`;
    document.body.appendChild(r);setTimeout(()=>r.remove(),800);
  }
  setTimeout(()=>sp.remove(),500);
});

/* -- PARALLAX -- */
window.addEventListener('scroll',()=>{
  document.querySelectorAll('.npar').forEach((el,i)=>{el.style.transform=`translateY(${scrollY*(.05+(i%2?.02:-.02))}px)`;});
},{passive:true});

/* ======================================
   SEARCH ENGINE
====================================== */
const sf=document.getElementById('srch-input');
const sr=document.getElementById('srch-results');
const sc2=document.getElementById('srch-clear');

if(sf&&sr){
  const search=()=>{
    const q=sf.value.trim().toLowerCase();
    if(sc2)sc2.style.display=q?'block':'none';
    if(!q){sr.style.display='none';return;}
    const hits=DB.filter(d=>d.name.toLowerCase().includes(q)||d.desc.toLowerCase().includes(q)||d.tags.toLowerCase().includes(q));
    sr.style.display='block';
    if(!hits.length){sr.innerHTML=`<div class="srch-empty">?? "${sf.value}" — natija topilmadi</div>`;return;}
    sr.innerHTML=hits.map(h=>`
      <a class="sr-item" href="${h.href}">
        <img class="sri-img" src="${h.img}" alt="${h.name}" onerror="this.style.background='rgba(232,0,45,.08)';this.src='';"/>
        <div><div class="sri-cat">${h.cat}</div><div class="sri-name">${h.name}</div><div class="sri-desc">${h.desc}</div></div>
      </a>`).join('');
  };
  sf.addEventListener('input',search);
  if(sc2)sc2.addEventListener('click',()=>{sf.value='';sr.style.display='none';sc2.style.display='none';sf.focus();});
  document.addEventListener('click',e=>{if(!e.target.closest('.srch-wrap'))sr.style.display='none';});
}

console.log('%c? COSMOS V3 — Online','color:#e8002d;font-family:monospace;font-size:13px;background:#060408;padding:4px 10px;');