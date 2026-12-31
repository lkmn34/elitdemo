const kare=[...document.querySelectorAll('.ek')];
const olc=()=>kare.forEach(k=>{const f=k.firstElementChild,w=+k.dataset.w||(innerWidth<861?390:1280),o=k.clientWidth/w;f.style.width=w+'px';f.style.height=k.clientHeight/o+'px';f.style.transform='scale('+o+')'});
const ro=new ResizeObserver(olc);kare.forEach(k=>ro.observe(k));olc();
const ek=document.querySelector('.ekran'),ac=ek.querySelector('a'),ad=ek.querySelector('span');
document.querySelectorAll('.gez li button').forEach((b,_,h)=>b.onclick=()=>{h.forEach(x=>x.setAttribute('aria-pressed',x===b));ek.querySelector('iframe').contentWindow.location.replace(new URL(b.dataset.u,location.href));ac.href=b.dataset.u;ad.textContent=b.querySelector('b').textContent});
const mb=document.querySelector('.menubtn'),mn=document.querySelector('.menu');
const kapa=()=>{mn.classList.remove('acik');mb.setAttribute('aria-expanded',false)};
mb.onclick=()=>mb.setAttribute('aria-expanded',mn.classList.toggle('acik'));mn.onclick=e=>{if(e.target.closest('a'))kapa()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('acik')){kapa();mb.focus()}});
const nf=document.querySelector('.nt form'),ck=document.querySelector('.cikti'),pr=ck.querySelector('.cik'),kp=ck.querySelector('button');
nf.onsubmit=e=>{e.preventDefault();const s=[...nf.querySelectorAll(':checked')].map(x=>x.value),n=nf.not.value.trim(),h=nf.querySelector('.hata');
 const bos=!s.length&&!n;h.style.display=bos?'block':'none';if(bos){nf.not.focus();return}
 pr.textContent='Merhaba, yeni site tasarımını inceledim.'+(s.length?'\nKonuşmak istediklerim: '+s.join(', ')+'.':'')+(n?'\nNotum: '+n:'');ck.hidden=false;kp.textContent='Metni kopyala';ck.focus()};
kp.onclick=async()=>{try{await navigator.clipboard.writeText(pr.textContent);kp.textContent='Kopyalandı'}catch{const r=document.createRange();r.selectNodeContents(pr);getSelection().removeAllRanges();getSelection().addRange(r);kp.textContent='Metin seçildi, kopyalayın'}};
