/* ورشة القصة: تجمع إجابات صاحب المكان في مسودة. كل شيء يجري في متصفح الزائر. */
{
const ar=document.documentElement.lang==='ar', T=(a,e)=>ar?a:e, $=i=>document.getElementById(i);
const FIELDS=['name','where','see','sense','people','origin','event','turn','today','message'], PICKS=['kind','source','open'];
const KEY='tourjuman-story-'+(ar?'ar':'en'), f=$('f'), sets=[...f.querySelectorAll('fieldset')];
let step=0, kind='story', done=false;

const EX=ar?{name:'قرية ذي عين',where:'تهامة الباحة',see:'بيوت من حجر داكن تتدرّج على هضبة بيضاء، وتحتها النخيل والموز',sense:'صوت ماء لا ينقطع، ورائحة الكادي',people:'كان المكان مرعى لرعاة يجلبون ماءهم من بعيد',origin:'سُمّيت القرية باسم العين التي تجري في أسفلها',event:'سقطت عصا حاج يماني في بئر بأعلى السراة، وفي جوفها ذهبه، فتتبّع الماء تحت الصخر حتى وصل إلى هذه الهضبة، وضرب الحجر',turn:'تفجّر الماء من الصخر ومعه العصا، فاستقرّ الناس وبنوا قريتهم',today:'ما زالت العين تجري، والبيوت واقفة على الهضبة',message:'الماء يعرف طريقه، ومن تتبّعه وجد وطناً',kind:'village',source:'legend',open:'scene'}
:{name:'Dhi Ayn village',where:'the Tihama of Al-Baha',see:'Houses of dark stone step up a white hill, with palms and bananas below',sense:'The sound of water that never stops, and the scent of kadi',people:'It was grazing land for herders who carried their water from far away',origin:'The village is named after the spring that runs at its foot',event:'A Yemeni pilgrim dropped his staff into a well high in the Sarawat, with his gold hidden inside it. He followed the water under the rock to this hill and struck the stone',turn:'Water burst from the rock, carrying the staff, so people settled and built their village',today:'The spring still runs, and the houses still stand on the hill',message:'Water knows its way, and whoever follows it finds a home',kind:'village',source:'legend',open:'scene'};

const read=()=>{const o={};FIELDS.forEach(k=>o[k]=$(k).value.trim());PICKS.forEach(k=>o[k]=f.elements[k].value);return o};
const write=o=>{FIELDS.forEach(k=>{if(typeof o[k]==='string')$(k).value=o[k]});PICKS.forEach(k=>{const r=o[k]&&$(k+'-'+o[k]);if(r)r.checked=true})};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({...read(),step,done}))}catch(e){}};
/* جملة مكتملة: تُضاف النقطة إن غابت */
const s=x=>!x?'':/[.!?؟…»"”]$/.test(x)?x:x.replace(/[،,:؛;]+$/,'')+'.';
const bare=x=>x.replace(/[.،,]+$/,'');
const join=(...a)=>a.filter(Boolean).join(' ');
const SRC=()=>({people:T('يروي أهل المكان: ','Local people tell it this way: '),legend:T('وتروي الحكاية المتوارثة: ','The old tale goes like this: '),book:T('وتذكر المصادر: ','The records say: '),me:T('وهذا ما عشته بنفسي: ','This is what I lived through myself: ')});

const MAKE={
 story(o){
  const at=o.where&&bare(o.where), n=bare(o.name);
  const first=o.open==='ask'?join(T('ما الذي يخفيه هذا المكان عمّن يمرّ به مسرعاً؟','What does this place hide from those who hurry past?'),T(`اسمه ${n}${at?'، وموقعه '+at:''}.`,`Its name is ${n}${at?', in '+at:''}.`),s(o.see),s(o.sense))
   :o.open==='tale'?join(T(`يُحكى أنّ ${at?'في '+at+' ':'على هذه الأرض '}مكاناً اسمه ${n}.`,`It is told that ${at?'in '+at:'in this land'} there is a place called ${n}.`),s(o.see),s(o.sense))
   :join(s(o.see),s(o.sense),(o.see||o.sense)?T(`هذا أول ما يلقاك في ${n}${at?'، في '+at:''}.`,`This is what first meets you at ${n}${at?', in '+at:''}.`):T(`هنا ${n}${at?'، في '+at:''}.`,`This is ${n}${at?', in '+at:''}.`));
  return [first,
   join(s(o.people),o.origin&&T('أما الاسم فله خبر: ','The name has its own story. ')+s(o.origin)),
   o.event&&SRC()[o.source]+s(o.event),
   o.turn&&T('ومن هنا تغيّر كل شيء. ','From there everything changed. ')+s(o.turn),
   o.today&&T('واليوم: ','And today? ')+s(o.today),
   o.message&&T(`فإذا غادرت، فاحمل معك هذا: `,'When you leave, take this with you: ')+s(o.message)];
 },
 sign(o){return [bare(o.name),o.event?SRC()[o.source].replace(/^و/,'')+s(o.event):join(s(o.see),s(o.people)),s(o.turn),s(o.message)]},
 guide(o){
  const n=bare(o.name);
  return [T(`أهلاً بكم في ${n}. قفوا معي هنا لحظة قبل أن نمشي.`,`Welcome to ${n}. Stand here with me a moment before we walk.`),
   o.see&&T('انظروا أمامكم. ','Look ahead of you. ')+s(o.see),
   o.sense&&T('والآن أغمضوا أعينكم، ماذا تلاحظون؟ (انتظر إجاباتهم) ','Now close your eyes. What do you notice? (Wait for answers.) ')+s(o.sense),
   join(s(o.people),o.origin&&T('ومن منكم يخمّن من أين جاء الاسم؟ (انتظر) ','Can anyone guess where the name comes from? (Wait.) ')+s(o.origin)),
   o.event&&SRC()[o.source]+s(o.event),
   o.turn&&T('فماذا تظنون أنه حدث بعد ذلك؟ (انتظر) ','What do you think happened next? (Wait.) ')+s(o.turn),
   o.today&&T('وهذا ما بقي أمامكم اليوم: ','And this is what remains before you today: ')+s(o.today),
   o.message&&T('وقبل أن نمضي، خذوا هذه معكم: ','Before we move on, take this with you: ')+s(o.message)];
 }};
const GAPS=()=>[['event',3,T('الحدث: قصتك الآن وصف بلا حكاية. اسأل أكبر أهل المكان سناً عن أمر جرى فيه.','The event: right now you have a description without a tale. Ask the oldest person there about something that happened.')],['turn',3,T('ما تغيّر بعد الحدث: هنا يشعر الزائر أن ما جرى كان مهماً.','What changed afterwards: this is where the visitor feels it mattered.')],['people',2,T('الناس: الزائر يتذكر شخصاً أكثر مما يتذكر جداراً.','The people: visitors remember a person better than a wall.')],['sense',1,T('ما يُسمع ويُشمّ: تفصيلة واحدة تُدخل القارئ إلى المكان.','Sound and scent: one detail brings the reader into the place.')],['origin',2,T('أصل الاسم: هو أول ما يسأل عنه الزائر.','The origin of the name: it is the first thing visitors ask.')],['message',4,T('ما يحمله الزائر معه: جملة واحدة تكفي.','What the visitor carries away: one sentence is enough.')],['today',4,T('ما بقي اليوم: يربط الحكاية بما يراه الزائر أمامه.','What remains today: it ties the tale to what the visitor sees.')]];

const text=()=>MAKE[kind](read()).filter(Boolean).join('\n\n');
function draw(){
  sets.forEach((x,i)=>x.hidden=i!==step);
  $('fill').style.width=(step+1)/sets.length*100+'%';
  const N=n=>n.toLocaleString(ar?'ar-SA-u-nu-arab':'en');
  $('count').textContent=T(`الخطوة ${N(step+1)} من ${N(sets.length)}`,`Step ${step+1} of ${sets.length}`);
  $('back').style.visibility=step?'visible':'hidden';
  $('next').textContent=step===sets.length-1?T('اصنع المسودة','Make the draft'):T('التالي','Next');
  $('work').hidden=done; $('result').hidden=!done;
  if(!done)return;
  const o=read(), d=text(), w=d.split(/\s+/).length;
  $('rt').textContent=bare(o.name); $('draft').textContent=d;
  $('kinds').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kind));
  $('words').textContent=T(`عدد الكلمات: ${N(w)}. `,`${w} words. `)+(kind==='sign'?(w>70?T('اللوحة تُقرأ وقوفاً، فحاول ألا تزيد على ٧٠ كلمة.','Signs are read standing up, so try to stay under 70 words.'):T('طول مناسب للوحة تُقرأ وقوفاً.','A good length for a sign read standing up.')):kind==='guide'?T('ما بين القوسين توجيه للمرشد، لا يُقال.','Words in brackets are cues for the guide, not to be spoken.'):'');
  const g=GAPS().filter(x=>!o[x[0]]);
  $('gaps').hidden=!g.length;
  $('gl').replaceChildren(...g.map(([,st,m])=>{const li=document.createElement('li'),b=document.createElement('button');li.textContent=m+' ';b.type='button';b.className='link';b.textContent=T('أضفها','Add it');b.onclick=()=>go(st,false);li.append(b);return li}));
  const kindName=$('kind-'+o.kind).nextElementSibling.textContent, srcName=$('source-'+o.source).nextElementSibling.textContent;
  const L=T({where:'الموقع',see:'ما يُرى',sense:'ما يُسمع ويُشمّ',people:'الناس',origin:'الاسم',event:'الحدث',turn:'ما تغيّر',today:'اليوم',message:'الرسالة'},{where:'Where',see:'Seen',sense:'Sensed',people:'People',origin:'Name',event:'Event',turn:'Change',today:'Today',message:'Message'});
  let m=T('السلام عليكم، هذه إجاباتي من ورشة القصة في تُرجمان:\n','Hello, these are my answers from the TourJuman story workshop:\n')+`${bare(o.name)} (${kindName})\n`+Object.keys(L).filter(k=>o[k]).map(k=>`${L[k]}: ${o[k]}`).join('\n')+(o.event?`\n${T('مصدر الحكاية','Source')}: ${srcName}`:'');
  if(m.length>1500)m=m.slice(0,1500)+'…';
  $('send').href='https://wa.me/966550769242?text='+encodeURIComponent(m);
}
function go(n,fin){step=n;done=fin;$('err').hidden=true;draw();save();const h=fin?$('rt'):sets[n].querySelector('legend');h.focus({preventScroll:true});(fin?$('result'):$('work')).scrollIntoView({block:'start'})}
f.addEventListener('submit',e=>{e.preventDefault();
  if(!$('name').value.trim()){if(step)go(0,false);$('err').hidden=false;$('name').focus();return}
  step<sets.length-1?go(step+1,false):go(step,true)});
f.addEventListener('input',()=>{$('err').hidden=true;save()});
$('back').onclick=()=>go(Math.max(0,step-1),false);
$('edit').onclick=()=>go(0,false);
$('kinds').onclick=e=>{const b=e.target.closest('button');if(b){kind=b.dataset.k;draw()}};
/* المثال يُعرض كاملاً، ولا يمحو ما كتبه الزائر: تُحفظ إجاباته وتعود عند «ابدأ» */
let mine=null;
const keep=o=>{mine=o;try{o?localStorage.setItem(KEY+'-mine',JSON.stringify(o)):localStorage.removeItem(KEY+'-mine')}catch(e){}};
try{mine=JSON.parse(localStorage.getItem(KEY+'-mine'))}catch(e){}
$('example').onclick=()=>{const o=read();if(FIELDS.some(k=>o[k])&&o.name!==EX.name)keep(o);write(EX);go(sets.length-1,true)};
$('again').onclick=()=>{f.reset();if(mine){write(mine);keep(null)}kind='story';go(0,false)};
$('copy').onclick=async()=>{const b=$('copy'),old=T('انسخ النص','Copy text');let ok=true;
  try{await navigator.clipboard.writeText(text())}catch(e){ok=false;const r=document.createRange();r.selectNodeContents($('draft'));const q=getSelection();q.removeAllRanges();q.addRange(r);try{ok=document.execCommand('copy')}catch(_){}}
  b.textContent=ok?T('نُسخ','Copied'):T('حدّدتُ النص، فانسخه','Text selected, copy it');setTimeout(()=>b.textContent=old,2500)};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o){write(o);step=Math.min(Math.max(o.step|0,0),sets.length-1);done=!!o.done&&!!o.name}}catch(e){}
draw();
}
