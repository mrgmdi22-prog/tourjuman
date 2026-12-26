/* تنقّل التطبيق: كل قسم شاشة تفتح برابطها، وزر الرجوع في الجوال يعمل كالمعتاد */
{
const all=s=>[...document.querySelectorAll(s)], one=s=>document.querySelector(s);
const views=all('.view'), lang=one('.lang');
if(views.length){
  const old={juman:'name',top:'home'}, base=document.title, langBase=lang.getAttribute('href');
  const open=first=>{
    let id=location.hash.slice(1); id=old[id]||id;
    const v=views.find(x=>x.id==='v-'+id)||views[0]; id=v.id.slice(2);
    views.forEach(x=>x.classList.toggle('on',x===v));
    one('.back').hidden=id==='home'; document.body.dataset.at=id; id==='name'?one('.who').setAttribute('aria-current','page'):one('.who').removeAttribute('aria-current');
    all('.dock a').forEach(a=>{const on=a.dataset.tab===(id==='contact'?'contact':id==='name'?'':'home');on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
    document.title=id==='home'?base:v.dataset.title+' | '+base.split(' | ')[0];
    lang.setAttribute('href',langBase+(id==='home'?'':'#'+id));
    scrollTo({top:0,behavior:'instant'});
    if(!first){const h=v.querySelector('h1,h2');if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}}
  };
  addEventListener('hashchange',()=>open(false)); open(true);
  /* إعادة الضغط على الشاشة المفتوحة ترفعها إلى أولها */
  all('.dock a,.brand').forEach(a=>a.addEventListener('click',()=>{if(a.getAttribute('href')===location.hash)scrollTo({top:0})}));
}
/* إضافة الموقع إلى شاشة الجوال */
const box=one('.install'), solo=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(box&&!solo){
  const b=box.querySelector('button'), tip=box.querySelector('.note'); let ask=null;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;box.hidden=false});
  addEventListener('appinstalled',()=>box.hidden=true);
  if(/iPhone|iPad/.test(navigator.userAgent))box.hidden=false;
  b.onclick=()=>{if(ask){ask.prompt();ask=null}else tip.hidden=false};
}
if('serviceWorker' in navigator&&location.hostname.endsWith('tourjuman.com'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
