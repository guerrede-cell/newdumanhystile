/* ---- Contact form: paste your Formspree address between the quotes, e.g. https://formspree.io/f/abcdwxyz ---- */
const FORM_ENDPOINT = "";
/* While it is empty, the form opens the visitor's email app addressed to info@dumanhystile.com. */

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const burger=$('.burger');
burger?.addEventListener('click',()=>{const o=$('.head').classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu'});

/* reveals + lazy video */
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(e=>seen.observe(e));
const vio=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{
  if(i){if(!v.src)v.src=v.dataset.src;if(!calm)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'150px'});
$$('video[data-src]').forEach(v=>{if(calm)v.controls=true;vio.observe(v)});

/* hero: the photo is set tile by tile */
const hc=$('#lay');
if(hc){const c=hc.getContext('2d'),im=new Image();let W,H,D,T=[],G=[],GT=0,t0=0,raf=0,mx=null,my=null,tx,ty,mob;
  const ease=x=>1-Math.pow(1-x,3);
  function size(){D=Math.min(devicePixelRatio||1,2);W=hc.clientWidth;H=hc.clientHeight;hc.width=W*D;hc.height=H*D;mob=innerWidth<=800;
    const tw=mob?W/11:Math.max(38,W/33),th=tw*3,x0=mob?0:W*.5,cols=Math.ceil((W-x0)/tw)+(mob?0:3),rows=Math.ceil(H/th);
    const px=x0,pw=W-px,s=Math.max(pw/im.width,H/im.height),dw=im.width*s,dh=im.height*s,ox=px+(pw-dw)/2,oy=(H-dh)*.32;
    G=[ox,oy,dw,dh,px];T=[];for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const i=k-(mob?0:3),x=x0+i*tw,y=H-(r+1)*th;
      if(i<0&&((r*7+i*5+40)%9)>[2,4,6][i+3])continue;           /* ragged edge, still being tiled */
      T.push({x,y,w:tw,h:th,sx:(x-ox)/s,sy:(y-oy)/s,sw:tw/s,sh:th/s,d:r*190+k*24+((k*37+r*53)%7)*22,photo:i>=0&&(x-ox)>=0,sh2:((k*31+r*17)%10)/10})}
    GT=Math.max(...T.map(q=>q.d))+300;tx=mx=mob?W*.5:x0;ty=my=mob?H*.6:H*.72}
  function draw(now){const t=calm?1e6:now-t0;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);let live=false;
    mx+=(tx-mx)*.14;my+=(ty-my)*.14;if(Math.abs(tx-mx)+Math.abs(ty-my)>.4)live=true;
    const gp=Math.min(1,Math.max(0,(t-GT)/1100));if(gp<1)live=true;  /* then it gets grouted */
    if(gp){c.globalAlpha=gp*.8;c.save();c.beginPath();c.rect(G[4],0,W,H);c.clip();c.drawImage(im,G[0],G[1],G[2],G[3]);c.restore()}
    for(const q of T){let p=(t-q.d)/420;if(p<=0){live=true;continue}if(p<1)live=true;p=ease(Math.min(1,p));
      const g=1,z=1+(1-p)*.22,w=(q.w-g*2)*z,h=(q.h-g*2)*z,x=q.x+q.w/2-w/2,y=q.y+q.h/2-h/2-(1-p)*26;
      c.globalAlpha=p;
      if(q.photo)c.drawImage(im,q.sx,q.sy,q.sw,q.sh,x,y,w,h);
      else{c.fillStyle=['#5b6a57','#66745f','#52604f','#6d7a66'][Math.floor(q.sh2*4)];c.fillRect(x,y,w,h);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x+3,y+3,w*.22,h-6)}
      const d=Math.hypot(q.x+q.w/2-mx,q.y+q.h/2-my),gl=Math.max(0,1-d/190);
      if(gl>0){c.globalAlpha=p*gl*.34;c.fillStyle='#fff';c.fillRect(x,y,w,h)}}
    const lp=Math.min(1,Math.max(0,t/900));c.globalAlpha=1;c.save();c.shadowColor='#3dff68';c.shadowBlur=12;c.fillStyle='#3dff68';
    c.fillRect(mx-.75,H*(1-lp),1.5,H*lp);const hx=mob?0:W*.5;c.fillRect(hx,my-.75,(W-hx)*lp,1.5);c.restore();
    raf=live?requestAnimationFrame(draw):0}
  const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  im.onload=()=>{size();t0=performance.now()+250;kick()};im.src='media/hero.webp';
  hc.parentElement.addEventListener('pointermove',e=>{const b=hc.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;if(y<0||(!mob&&x<W*.5))return;tx=x;ty=y;kick()});
  let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(im.complete&&hc.clientWidth!==W){size();t0=-1e6;kick()}},120)})}

/* before / after */
$$('.ba').forEach(b=>{const i=$('input',b);const set=v=>b.style.setProperty('--x',v+'%');i.addEventListener('input',()=>{b.dataset.t=1;set(i.value)});
  b.sweep=()=>{if(calm)return;delete b.dataset.t;const s=performance.now();(function f(n){if(b.dataset.t)return;const p=Math.min(1,(n-s)/2000),v=50+Math.sin(p*Math.PI*2)*34*(1-p*.25);set(p<1?v:50);if(p<1)requestAnimationFrame(f);else i.value=50})(s)};
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();b.sweep()}},{threshold:.5}).observe(b)});
$$('[data-ba]').forEach((b,_,all)=>{b.addEventListener('click',()=>{const d=b.dataset,box=$('#ba');all.forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});
    box.classList.toggle('wide',d.wide==='1');$('.a',box).src=`media/${d.ba}-after.webp`;$('.b',box).src=`media/${d.ba}-before.webp`;$('.a',box).alt=d.aa;$('.b',box).alt=d.bb;$('.l1',box).textContent=d.l1;$('.l2',box).textContent=d.l2;box.sweep()});
  b.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();const n=all[(all.indexOf(b)+k+all.length)%all.length];n.focus();n.click()}})});

/* sticky build story */
const steps=$$('.steps li');
if(steps.length){const pics=$$('.pin img'),line=$('.pin i');const go=n=>{steps.forEach((s,i)=>s.classList.toggle('on',i===n));pics.forEach((p,i)=>p.classList.toggle('on',i<=n));line.style.setProperty('--p',(n+1)/steps.length*100+'%')};go(0);
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)go(steps.indexOf(e.target))}),{rootMargin:'-48% 0px -48% 0px'});steps.forEach(s=>so.observe(s))}

/* pattern lab */
const pc=$('#pat');
if(pc){const c=pc.getContext('2d');let T=[],W,H,D,t0,raf=0,tile,grout;
  const mix=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v+a)))).join()})`};
  const rnd=i=>{const x=Math.sin(i*127.1)*43758.5;return x-Math.floor(x)};
  const P={
    Herringbone(u){const L=u*4,w=u,out=[];for(let a=-14;a<34;a++)for(let b=-26;b<26;b++){const x=(a*1+b*4)*w,y=(a*1-b*4)*w;out.push({r:[x,y,L,w]},{r:[x,y+w,w,L]})}return{t:out,rot:45}},
    Stacked(u){const o=[];for(let x=0;x<W;x+=u)for(let y=0;y<H;y+=u*3)o.push({r:[x,y,u,u*3]});return{t:o}},
    Subway(u){const o=[],w=u*2.4,h=u*1.2;let r=0;for(let y=0;y<H;y+=h,r++)for(let x=r%2?-w/2:0;x<W;x+=w)o.push({r:[x,y,w,h]});return{t:o}},
    Hexagon(u){const o=[],R=u*.95,w=R*Math.sqrt(3);let r=0;for(let y=0;y<H+R;y+=R*1.5,r++)for(let x=r%2?w/2:0;x<W+w;x+=w)o.push({p:[...Array(6)].map((_,i)=>[x+R*Math.sin(i*Math.PI/3),y+R*Math.cos(i*Math.PI/3)])});return{t:o}},
    'Octagon and dot'(u){const o=[],s=u*1.7,k=s*.29;for(let y=0;y<H+s;y+=s)for(let x=0;x<W+s;x+=s){o.push({p:[[x+k,y],[x+s-k,y],[x+s,y+k],[x+s,y+s-k],[x+s-k,y+s],[x+k,y+s],[x,y+s-k],[x,y+k]]},{dot:1,p:[[x,y-k],[x+k,y],[x,y+k],[x-k,y]]})}return{t:o}},
    'Quarter circle'(u){const o=[],s=u*2;let r=0;for(let y=0;y<H;y+=s,r++){let k=0;for(let x=0;x<W;x+=s,k++)o.push({q:[x,y,s,(k%2)+(r%2)*2]})}return{t:o}}};
  function build(){D=Math.min(devicePixelRatio||1,2);W=pc.clientWidth;H=pc.clientHeight;pc.width=W*D;pc.height=H*D;const f=new FormData($('#lab'));tile=f.get('tile');grout=f.get('grout');const u=Math.max(26,W/24),g=P[f.get('pattern')](u),cs=Math.SQRT1_2;
    T=g.t.map((q,i)=>{if(q.r){const[x,y,w,h]=q.r;q.p=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]}if(q.q){const[x,y,s]=q.q;q.p=[[x,y],[x+s,y],[x+s,y+s],[x,y+s]]}
      if(g.rot)q.p=q.p.map(([x,y])=>[(x-y)*cs+W*.2,(x+y)*cs-H*.1]);const cx=q.p.reduce((a,p)=>a+p[0],0)/q.p.length,cy=q.p.reduce((a,p)=>a+p[1],0)/q.p.length;return{...q,cx,cy,s:rnd(i)*22-11}})
      .filter(q=>q.cx>-u*3&&q.cx<W+u*3&&q.cy>-u*3&&q.cy<H+u*3);
    T.forEach(q=>q.d=(q.cx/W*.75+q.cy/H*.5)*1250+rnd(q.cx+q.cy)*90);
    const link=$('#ask');link.href='contact-us.html?pattern='+encodeURIComponent(f.get('pattern'));t0=performance.now();if(!raf)raf=requestAnimationFrame(draw)}
  function draw(n){const t=calm?1e6:n-t0;let live=false;c.setTransform(D,0,0,D,0,0);c.fillStyle=grout;c.fillRect(0,0,W,H);
    for(const q of T){let p=(t-q.d)/260;if(p<=0){live=true;continue}if(p<1)live=true;p=Math.min(1,p);const e=1-Math.pow(1-p,3),z=1.25-.25*e,sh=.5;c.globalAlpha=e;
      const m=T.length>1e3?.95:.955;c.beginPath();q.p.forEach(([x,y],i)=>{const dx=x-q.cx,dy=y-q.cy,l=Math.hypot(dx,dy),k=(l-2)/l*z;c[i?'lineTo':'moveTo'](q.cx+dx*k,q.cy+dy*k)});c.closePath();
      c.fillStyle=q.dot?'#23292b':mix(q.q?'#f3f3ee':tile,q.s*(q.q?.3:1));c.fill();
      if(q.q){const[x,y,s,o]=q.q,a=[[x,y],[x+s,y],[x,y+s],[x+s,y+s]][o];c.save();c.clip();c.beginPath();c.arc(a[0],a[1],s*.98,0,7);c.fillStyle=mix(tile,q.s);c.fill();c.restore()}}
    c.globalAlpha=1;raf=live?requestAnimationFrame(draw):0}
  $('#lab').addEventListener('change',build);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();build()}},{threshold:.2}).observe(pc);
  let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(pc.clientWidth!==W&&W)build()},150)})}

/* gallery */
const dlg=$('dialog');
if(dlg){const all=$$('[data-full]');let cur=0;const vis=()=>all.filter(b=>!b.hidden);
  const show=i=>{const v=vis();cur=(i+v.length)%v.length;const b=v[cur],f=b.dataset.full,m=$('.m',dlg);m.replaceChildren();const e=document.createElement(f.endsWith('mp4')?'video':'img');if(e.tagName==='VIDEO'){e.controls=e.muted=e.loop=e.playsInline=true;e.autoplay=!calm}else e.alt=b.dataset.cap;e.src=f;m.append(e);$('p',dlg).textContent=b.dataset.cap};
  all.forEach(b=>b.addEventListener('click',()=>{show(vis().indexOf(b));dlg.showModal()}));
  $('.x',dlg).onclick=()=>dlg.close();$('.nx',dlg).onclick=()=>show(cur+1);$('.pv',dlg).onclick=()=>show(cur-1);
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});dlg.addEventListener('click',e=>{if(e.target.classList.contains('m'))dlg.close()});dlg.addEventListener('close',()=>$('.m',dlg).replaceChildren());
  $$('.filt button').forEach((b,_,a)=>b.addEventListener('click',()=>{a.forEach(x=>x.setAttribute('aria-pressed',x===b));all.forEach(t=>t.hidden=b.dataset.f!=='all'&&!t.dataset.k.split(' ').includes(b.dataset.f))}))}

/* contact form */
const fm=$('#quote');
if(fm){const p=new URLSearchParams(location.search).get('pattern');if(p){fm.message.value=`I'm interested in a ${p.toLowerCase().slice(0,40)} tile pattern. `}
  fm.addEventListener('submit',async e=>{e.preventDefault();const m=$('.msg',fm),d=new FormData(fm);if(d.get('_gotcha'))return;
    if(!FORM_ENDPOINT){const b=[...d].filter(([k,v])=>v&&k!=='_gotcha').map(([k,v])=>`${k}: ${v}`).join('\n');location.href=`mailto:info@dumanhystile.com?subject=${encodeURIComponent('Website request: '+d.get('project'))}&body=${encodeURIComponent(b)}`;m.textContent='Your email app should open with your request filled in. Press send there, or call 908-887-8475.';return}
    const b=$('button',fm);b.disabled=true;m.textContent='Sending…';
    try{const r=await fetch(FORM_ENDPOINT,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw 0;fm.reset();m.textContent='Request sent. We’ll be in touch.'}catch{m.textContent='That didn’t send. Please call 908-887-8475 or email info@dumanhystile.com.'}b.disabled=false})}
