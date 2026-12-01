
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* intro */
const word='SAMPANNA';$('#introT').innerHTML=[...word].map((c,i)=>`<span style="animation-delay:${i*.08}s">${c}</span>`).join('');
setTimeout(()=>$('#intro').classList.add('go'),1700);setTimeout(()=>$('#intro').remove(),2800);
/* i18n */
const T={en:{},ne:{
n1:'काम',n2:'सीप',n3:'ब्लग',n4:'सम्पर्क',badge:'ब्रान्ड कोल्याब र क्लाइन्ट प्रोजेक्टका लागि खुला',h1a:'म कन्टेन्ट बनाउँछु र क्याम्पेन चलाउँछु, जो',h1b:'बिक्छन्',
lead:'सम्पन्न घिमिरे: कन्टेन्ट क्रिएटर, डिजिटल मार्केटर र YuwaZ Digital का सीईओ, जसले कन्टेन्ट, सोसल मिडिया र विज्ञापनबाट ब्रान्ड बनाउँछ।',c1:'मेरो काम हेर्नुहोस्',c2:'सम्पर्क गर्नुहोस्',
w1:'छानिएका',w2:'काम',w3:'एजेन्सी क्याम्पेन, क्रिएटर कन्टेन्ट र कोड।',f1:'सबै',f2:'वेब र एप',f3:'क्याम्पेन र कन्टेन्ट',
p1:'खाना, फेसन, कस्मेटिक्स, ग्याजेट, घरजग्गा र तालिम क्षेत्रका क्लाइन्टका लागि कन्टेन्ट, सोसल मिडिया र विज्ञापन।',m1:'क्लाइन्टसँग काम',
p2:'नाच, भ्लग, कथा र मार्केटिङ कन्टेन्ट, के चल्छ भनेर प्रयोग गर्दै बनाइएको।',m2:'उच्चतम TikTok भ्युज',
p3:'अस्पतालको अपोइन्टमेन्ट र व्यवस्थापन प्रणाली।',p4:'फूलको अनलाइन ई-कमर्स प्रोजेक्ट।',p5:'कार्य प्राथमिकता तोक्ने उत्पादकता एप।',m3:'BCA प्रोजेक्ट',
s1:'सीप',s2:'म्याट्रिक्स',s3:'इन्जिनियरिङ',s4:'क्रिएटिभ र मार्केटिङ',i1:'प्रमाण र',i2:'प्रभाव',t1:'सम्पन्न प्रोजेक्ट',t3:'TikTok फलोअर',t4:'Instagram फलोअर',
b1:'नोट र',b2:'कथाहरू',b3:'एजेन्सी र क्रिएटर अकाउन्ट बनाउँदाका सिकाइ। यी ड्राफ्ट शीर्षक हुन्, आफ्ना पोस्टले बदल्नुहोस्।',
bp1:'पोस्ट बुस्ट गर्नु परफर्मेन्स मार्केटिङ किन होइन',bp2:'कलेजका साथीहरूसँग YuwaZ सुरु गर्दा',bp3:'१.३M भ्युजले हुक बारे के सिकायो',
n5:'सेवा',fa:'एजेन्सी',fc:'क्रिएटर',ft2:'टेक',y1:'खाना, फेसन, कस्मेटिक्स, ग्याजेट, घरजग्गा र तालिम ब्रान्डका लागि कन्टेन्ट, सोसल मिडिया र विज्ञापन। अप्रिल २०२६ मा स्थापना।',
cc1:'क्लाइन्ट काम',cc2:'कन्टेन्ट, सोसल मिडिया र विज्ञापनमा YuwaZ को हालको काम।',cc3:'उत्कृष्ट कन्टेन्ट',cc4:'प्रत्येक प्लेटफर्ममा अहिलेसम्मका सबैभन्दा राम्रो पोस्ट।',cc5:'उच्चतम Instagram भ्युज',
tb1:'टेक पृष्ठभूमि',tb2:'BCA प्रोजेक्ट: अस्पताल व्यवस्थापन, बगैँचा (फूल ई-कमर्स) र स्मार्ट टु-डु। वेबसाइट, ड्यासबोर्ड र अटोमेसनमा उपयोगी।',
va:'एजेन्सी',vb:'सेवाहरू',vc:'YuwaZ Digital ले ब्रान्डहरूलाई के दिन्छ।',sv1:'कन्टेन्ट र रिल्स',sd1:'स्क्रोल रोक्ने छोटा भिडियो, स्क्रिप्ट र कथा।',sv2:'सोसल मिडिया',sd2:'कन्टेन्ट क्यालेन्डर, पोस्टिङ, कम्युनिटी र मासिक रिपोर्ट।',
sv3:'पेड विज्ञापन',sd3:'लिड र बिक्रीमा केन्द्रित Meta र Google क्याम्पेन।',sv4:'ब्रान्ड र डिजाइन',sd4:'ब्रान्ड किट, पोस्टर र एकरूप क्रिएटिभ।',
sc:'कन्टेन्ट र क्रिएटिभ',sm:'मार्केटिङ र व्यवसाय',stt:'टेक',n6:'परिचय',ab1:'ब्रान्ड',ab2:'पछाडिको कथा',abp:'म सम्पन्न, नेपालको BCA विद्यार्थी, जसले कन्टेन्टप्रतिको माया एजेन्सीमा बदल्यो। अप्रिल २०२६ मा कलेजका साथीहरूसँग YuwaZ Digital सुरु गरेँ, र अहिले आफ्नै भिडियो बनाउँदै कन्टेन्ट, अपरेसन, CRM, क्लाइन्ट कम्युनिकेसन र क्रिएटिभ काम सम्हाल्छु।',
im1:'सीईओ मोड',im2:'क्यामेरा पछाडि',im3:'फुर्सदमा',tag:'युवा विचारले सञ्चालित',mo1:'क्यामेराअघि र पछाडिको',mo2:'जीवन',av:'नयाँ प्रोजेक्टका लागि उपलब्ध',lt:'कुरा गरौँ',nm1:'सम्पन्न',nm2:'घिमिरे',rl:'कन्टेन्ट क्रिएटर र डिजिटल मार्केटर',rd:'ध्यान खिच्ने र बिक्री बढाउने कन्टेन्ट, क्याम्पेन र ब्रान्ड।',cl:'सँगै काम गरौँ',
cr1:'क्रिएटर',cr2:'स्पटलाइट',crp:'नाच, टकिङ-हेड भिडियो, भ्लग, रमाइला आइडिया, कथाकथन, मार्केटिङ र व्यवसायसम्बन्धी कन्टेन्ट। लक्ष्य एउटै ढाँचा होइन, के चल्छ भनेर सिक्दै जानु हो।',k1:'आउनुहोस् केही',k2:'बनाऔँ',k3:'ब्रान्ड कोल्याब, क्याम्पेन वा कन्टेन्ट प्रोजेक्ट छ? म्यासेज गर्नुहोस् वा सिधै जोडिनुहोस्।',k4:'📅 कल बुक गर्नुहोस्',fn:'नाम',fm:'सन्देश',fs:'सन्देश पठाउनुहोस्'}};
$$('[data-i]').forEach(e=>T.en[e.dataset.i]??=e.innerHTML);
let lang='en';
function setLang(l){lang=l;document.documentElement.lang=l==='ne'?'ne':'en';$$('[data-i]').forEach(e=>e.innerHTML=T[l][e.dataset.i]??T.en[e.dataset.i]);$('#lang').textContent=l==='ne'?'English':'नेपाली';mq();skills(curS);try{localStorage.sgl=l}catch(e){}}
$('#lang').onclick=()=>setLang(lang==='en'?'ne':'en');
/* theme */
$('#theme').onclick=()=>{const d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;try{localStorage.sgt=t}catch(e){}};
/* marquee */
function mq(){const w=lang==='en'?['Content Creator','Digital Marketer','CEO · YuwaZ Digital','Storyteller','Growth Strategist']:['कन्टेन्ट क्रिएटर','डिजिटल मार्केटर','सीईओ · YuwaZ Digital','कथाकार','ग्रोथ रणनीतिकार'];const u=w.map(x=>`${x}<i>✺</i>`).join('');$('#mq1').innerHTML=u.repeat(8);$('#mq2').innerHTML=w.slice().reverse().map(x=>`${x}<i>✺</i>`).join('').repeat(8)}
/* reveal + counters */
const run=el=>{const t=+el.dataset.n,d=+el.dataset.d||0,s=performance.now();(function f(n){const p=Math.min((n-s)/1400,1);el.textContent=(t*p).toFixed(d);p<1&&requestAnimationFrame(f)})(s)};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('[data-n]').forEach(run);io.unobserve(x.target)}}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
/* project filter */
$$('#ft button').forEach(b=>b.onclick=()=>{$$('#ft button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('#pg article').forEach(a=>a.style.display=b.dataset.f==='all'||a.dataset.c===b.dataset.f?'':'none')});
/* skills (levels are placeholders: confirm with Sampanna) */
const LV={en:['Learning','Working','Strong'],ne:['सिक्दै','काम चलाउने','बलियो']};
const SK={c:[['Video Production',2],['Short-form & Reels',2],['Storytelling & Copywriting',2],['Canva / Design',2]],m:[['Meta Ads',2],['SEO / AEO',1],['CRM & Client Management',2],['Analytics (Excel / Power BI)',0]],t:[['Python / Flask',2],['Web Development',2],['SQL & Databases',1]]};
let curS='c';
function skills(k){curS=k;$('#sg').innerHTML=SK[k].map(([n,l])=>`<div class="card"><div class="sk">${n}<small>${LV[lang][l]}</small></div><div class="lvl"><i data-w="${(l+1)*33.3}%"></i></div></div>`).join('');setTimeout(()=>$$('.lvl i').forEach(i=>i.style.width=i.dataset.w),60)}
$$('#st button').forEach(b=>b.onclick=()=>{$$('#st button').forEach(x=>x.classList.remove('on'));b.classList.add('on');skills(b.dataset.s)});
/* form */
const R={n:v=>v.trim().length>1,e:v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),m:v=>v.trim().length>14};
const M={en:['Enter your name','Enter a valid email','At least 15 characters'],ne:['नाम लेख्नुहोस्','मान्य इमेल लेख्नुहोस्','कम्तीमा १५ अक्षर']};
const chk=(id,i)=>{const el=$('#'+id),v=R[id](el.value);el.classList.toggle('ok',v);el.classList.toggle('bad',!v);el.nextElementSibling.textContent=v?'':M[lang][i];return v};
['n','e','m'].forEach((id,i)=>$('#'+id).oninput=()=>chk(id,i));
$('#f').onsubmit=e=>{e.preventDefault();if(['n','e','m'].map((id,i)=>chk(id,i)).every(Boolean)){$('#ok').textContent=lang==='en'?'Thanks! Connect a form service to receive messages.':'धन्यवाद! सन्देश पाउन फारम सेवा जोड्नुहोस्।';e.target.reset();$$('.ok').forEach(x=>x.classList.remove('ok'))}};
/* cursor + progress + image reveal */
const cu=$('#cur');addEventListener('pointermove',e=>{cu.style.left=e.clientX+'px';cu.style.top=e.clientY+'px'});
document.addEventListener('pointerover',e=>cu.classList.toggle('big',!!e.target.closest('a,button')));
/* hero depth: portrait, name and neon spotlight follow the pointer at different speeds */
const hero=$('#home');let tx=0,ty=0,cx=0,cy=0;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&matchMedia('(pointer:fine)').matches){
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5});
 hero.addEventListener('pointerleave',()=>{tx=ty=0});
 (function loop(){cx+=(tx-cx)*.07;cy+=(ty-cy)*.07;const st=hero.style;st.setProperty('--px',cx*30+'px');st.setProperty('--py',cy*14+'px');st.setProperty('--nx',-cx*26+'px');st.setProperty('--gx',cx*220+'px');st.setProperty('--gy',cy*90+'px');requestAnimationFrame(loop)})();
}
addEventListener('scroll',()=>{$('#pgb').style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%'},{passive:true});
/* crossed tapes: opposite directions, speed boosts while scrolling */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let a=0,b=0,boost=0,ly=scrollY;
 addEventListener('scroll',()=>{boost=Math.min(Math.abs(scrollY-ly)*.35,16);ly=scrollY},{passive:true});
 (function tp(){const t1=$('#mq1'),t2=$('#mq2'),h1=t1.scrollWidth/2,h2=t2.scrollWidth/2,sp=1+boost;boost*=.92;
  if(h1>0){a=(a-sp)%h1;b=(b+sp*.8)%h2;t1.style.transform=`translateX(${a}px)`;t2.style.transform=`translateX(${b-h2}px)`}requestAnimationFrame(tp)})()}
/* init */
try{if(localStorage.sgt)document.documentElement.dataset.theme=localStorage.sgt}catch(e){}
mq();skills('c');try{if(localStorage.sgl==='ne')setLang('ne')}catch(e){}
