const PROGRAM={
 '7':['LGS hazırlık: 7. sınıf temeli','Konu eksikleri kapanır, 8. sınıfa düzenli çalışma alışkanlığıyla girilir.','lgs','7. sınıf'],
 '8':['LGS hazırlık: 8. sınıf','Ders, soru çözümü ve deneme her hafta aynı düzende ilerler.','lgs','8. sınıf'],
 '9':['Özel ders ve eğitim koçluğu','Okul derslerindeki eksik birebir derste kapanır, koç haftalık planı takip eder.','ozel','9-10. sınıf'],
 '11':['YKS hazırlık: 11. sınıf','TYT konularına erken başlanır, okul dersleriyle birlikte yürütülür.','yks','11. sınıf'],
 '12':['YKS hazırlık: 12. sınıf','TYT ve AYT birlikte planlanır, denemeler haftalık programa girer.','yks','12. sınıf'],
 'm':['YKS hazırlık: mezun','Gündüz ders, öğleden sonra kütüphane. Eksikler ilk haftada çıkarılır.','yks','Mezun']};
/* 2027 sınav tarihleri: LGS 13 Haziran, YKS 19-20 Haziran */
const SINAV={lgs:['LGS','2027-06-13'],yks:['YKS','2027-06-19']};
let secili='8';
const kalan=k=>{if(!SINAV[k])return"";const g=Math.ceil((new Date(SINAV[k][1]+"T00:00")-new Date())/864e5);return g>0?`2027 ${SINAV[k][0]} sınavına ${g} gün var.`:""};
function kur(k){
 const q=(s,f)=>k.querySelectorAll(s).forEach(f);
 q('.kabarcik input',r=>{r.checked=r.value===secili;r.onchange=()=>{secili=r.value;goster(k)}});goster(k);
 q('.sekme',s=>{const b=[...s.querySelectorAll('button')];const ac=i=>b.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1;k.querySelector('#'+x.getAttribute('aria-controls')).hidden=i!==j});
  b.forEach((x,i)=>{x.onclick=()=>ac(i);x.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+b.length)%b.length;ac(n);b[n].focus()}}});ac(0)});
 q('form',f=>{const s=f.elements.sinif;if(s&&!s.dataset.sabit&&bulundu)s.value=PROGRAM[secili][3];
  f.onsubmit=e=>{e.preventDefault();let ilk;const bak=(el,ok)=>{el.closest('.alan').classList.toggle('yanlis',!ok);el.setAttribute('aria-invalid',!ok);if(!ok&&!ilk)ilk=el};
   bak(f.ad,f.ad.value.trim().length>2);bak(f.telefon,f.telefon.value.replace(/\D/g,'').length>=10);bak(f.sinif,!!f.sinif.value);bak(f.kvkk,f.kvkk.checked);
   if(ilk){ilk.focus();return}
   const t=document.createElement('div');t.className='tamam';t.tabIndex=-1;t.setAttribute('role','status');
   t.innerHTML='<h3>Görüşme isteğiniz hazır</h3><p style="margin-top:12px"></p><p><b>Bu bir tasarım önerisidir, bilgileriniz hiçbir yere gönderilmedi.</b> Yayındaki sitede istek kuruma iletilir.</p>';
   t.querySelector('p').textContent=f.ad.value.trim()+', '+f.sinif.value+' için aradığınız saat: '+f.saat.value+'.';f.replaceWith(t);t.focus()}});
 if('IntersectionObserver'in window)q('.yol',y=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){y.classList.add('git');o.disconnect()}},{threshold:.25});o.observe(y)});
}
let bulundu=false;
function goster(k){const s=k.querySelector('.sonuc');if(!s)return;const p=PROGRAM[secili];bulundu=true;
 s.querySelector('h3').textContent=p[0];s.querySelector('.ne').textContent=p[1];const g=s.querySelector('.sayac');g.textContent=kalan(p[2]);g.hidden=!g.textContent;
 s.querySelectorAll('[data-prog]').forEach(a=>a.hidden=a.dataset.prog!==p[2]);const f=k.querySelector('form');if(f&&f.elements.sinif)f.elements.sinif.value=p[3]}
const mb=document.querySelector('.menubtn'),mn=document.querySelector('.menu');
const kapa=()=>{mn.classList.remove('acik');mb.setAttribute('aria-expanded',false)};
mb.onclick=()=>mb.setAttribute('aria-expanded',mn.classList.toggle('acik'));mn.onclick=e=>{if(e.target.closest('a'))kapa()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('acik')){kapa();mb.focus()}});
if(!window.TEKDOSYA)kur(document.querySelector('main'));
