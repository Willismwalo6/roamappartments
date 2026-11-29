(()=>{const $=(s,c=document)=>[...c.querySelectorAll(s)];
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}}),{threshold:.12});$('.rv').forEach(e=>io.observe(e));setTimeout(()=>$('.rv:not(.show)').forEach(e=>e.classList.add('show')),3500);
const sl=$('.slide'),dt=$('.dots button');let i=0,t;const go=n=>{sl[i]?.classList.remove('on');dt[i]?.classList.remove('on');i=(n+sl.length)%sl.length;sl[i]?.classList.add('on');dt[i]?.classList.add('on')};
if(sl.length){go(0);t=setInterval(()=>go(i+1),5500);dt.forEach((d,n)=>d.onclick=()=>{clearInterval(t);go(n)})}
window.addEventListener("load",()=>$("img[data-src]").forEach(i=>{i.srcset=i.dataset.srcset;i.src=i.dataset.src}));
const lb=document.getElementById('lb'),li=lb&&lb.querySelector('img');let gl=[],gi=0;
const show=n=>{gi=(n+gl.length)%gl.length;li.src=gl[gi].dataset.full||gl[gi].src;li.alt=gl[gi].alt};
$('.mason .ph, .zoom').forEach(f=>f.addEventListener('click',()=>{const im=f.querySelector('img');if(!im||im.style.display==='none')return;gl=$('.mason .ph img, .zoom img').filter(x=>x.style.display!=='none');show(gl.indexOf(im));lb.classList.add('on')}));
if(lb){lb.onclick=e=>{if(e.target===lb||e.target.dataset.x)lb.classList.remove('on')};lb.querySelector('.p').onclick=()=>show(gi-1);lb.querySelector('.n').onclick=()=>show(gi+1);
document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(gi-1);if(e.key==='ArrowRight')show(gi+1)})}
const today=new Date().toISOString().split('T')[0];
$('form[data-wa]').forEach(f=>{const ci=f.querySelector('[name=checkin]'),co=f.querySelector('[name=checkout]');
if(ci){ci.min=today;ci.onchange=()=>{co.min=ci.value;if(co.value&&co.value<=ci.value)co.value=''}}
const q=new URLSearchParams(location.search).get('apt'),ap=f.querySelector('[name=apartment]');if(q&&ap)[...ap.options].forEach(o=>{if(o.value===q)ap.value=q});
f.onsubmit=e=>{e.preventDefault();const fb=f.querySelector('.fb');
if(ci&&(!ci.value||!co.value||co.value<=ci.value)){fb.className='fb err';fb.textContent='Please choose a check-out date after your check-in date.';return}
let m=f.dataset.wa+'\n\n';[...f.elements].forEach(x=>{if(x.name&&x.value)m+=(x.dataset.l||x.name)+': '+x.value+'\n'});
fb.className='fb ok';fb.textContent='Thank you! Opening WhatsApp with your details pre-filled. Just press send to complete your inquiry.';
window.open('https://wa.me/254101169722?text='+encodeURIComponent(m),'_blank');f.reset()}});
const ck=document.getElementById('ck');try{if(ck&&!localStorage.getItem('roamck'))ck.classList.add('show')}catch(e){}
$('[data-ck]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('roamck',b.dataset.ck)}catch(e){}ck.classList.remove('show')});
$('.yr').forEach(e=>e.textContent=new Date().getFullYear())})();
