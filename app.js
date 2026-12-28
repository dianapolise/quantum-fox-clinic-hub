const app = document.querySelector('#app');
const zone = 'Asia/Tehran';
const digits = s => String(s).replace(/[0-9]/g, n => '۰۱۲۳۴۵۶۷۸۹'[n]);
const format = options => new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-arabext',
  {timeZone: zone, ...options});
const dateParts = format({day:'numeric',month:'long',year:'numeric'});
function persianDate(date, detailed=false) {
  const {day, month, year} = Object.fromEntries(dateParts.formatToParts(date).map(p=>[p.type,p.value]));
  return detailed ? `${weekday.format(date)}، ${day} ${month} ${year}` : `${day} ${month}`;
}
const weekday = format({weekday:'long'});
const clock = format({hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const localDay = new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});

let base, day = 0, current, lastRead;
function dateAt(offset) {
  // Anchor the Tehran calendar day at noon UTC to avoid device-local midnight.
  const parts = Object.fromEntries(localDay.formatToParts(base).map(p => [p.type,p.value]));
  return new Date(Date.UTC(+parts.year, +parts.month-1, +parts.day+offset, 12));
}
function updateDate() {
  base = new Date();
  document.querySelector('#today').innerHTML = icon('calendar') + persianDate(base,true);
}
function home() {
  const previous = current;
  current = undefined;
  document.title = 'انتخاب درمانگاه | کوانتوم فاکس';
  app.innerHTML = `<div class="intro"><h1>انتخاب درمانگاه</h1>
    <p>برای مشاهدهٔ برنامهٔ پزشکان و خدمات، درمانگاه مورد نظر را انتخاب کنید.</p></div>
    <div class="grid">${clinics.map((c,i)=>`
      <button class="clinic" data-id="${i}">
        ${building(i)}
        <span class="copy"><strong>${c.name}</strong>
          <span class="location">${icon('pin')}<span>${c.street}</span></span>
          <span class="open">مشاهدهٔ برنامه ${icon('arrow')}</span>
        </span>
      </button>`).join('')}</div>`;
  if(previous !== undefined) app.querySelectorAll('.clinic')[previous].focus();
}
const labels = {scheduled:'برنامه‌ریزی شده', cancelled:'لغو شده', unavailable:'در دسترس نیست'};
function physician({name,specialty,start,end,state}) {
  const overnight = end < start;
  return `<li class="shift ${state}">
    <div class="person"><strong>دکتر ${name}</strong><span>${specialty}</span></div>
    <div class="hours">${icon('clock')}<span>${digits(start)} تا ${digits(end)}
    ${overnight ? `<small>پایان در روز بعد، ${persianDate(dateAt(day+1))}</small>` : ''}</span></div>
    <span class="state">${labels[state]}</span></li>`;
}
function schedule() {
  const rows = demoSchedule(clinics[current],day);
  document.querySelectorAll('[data-day]').forEach((el,i) =>
    el.setAttribute('aria-pressed',String(i===day)));
  document.querySelector('#result').innerHTML = `
    <h3>${persianDate(dateAt(day),true)}</h3>
    ${rows?.length ? `<ul>${rows.map(physician).join('')}</ul>` :
      `<div class="empty">${icon('calendar')}<strong>${rows ? 'بدون حضور پزشک' : 'برنامه ثبت نشده است'}</strong>
      ${rows ? 'برای این روز، نبودِ شیفت پزشک تأیید شده است.' : 'هنوز اطلاعاتی برای این روز نداریم.'}</div>`}`;
}
function readLocal(manual=false) {
  lastRead = Date.now();
  schedule();
  document.querySelector('#stamp').textContent =
    (manual ? 'بازخوانی شد' : 'آخرین بازخوانی محلی') + ' · ' + clock.format(lastRead) + ' به وقت تهران';
}
// Keep demo contacts inert. A production renderer can accept verified numbers separately.
function contactPhone() {
  return `<div class="contact-phone">${icon('phone')} شمارهٔ نمایشی
    <bdi dir="ltr">${demoPhone}</bdi></div>`;
}
function dashboard(i) {
  current=i;
  day=0;
  const c=clinics[i];
  document.title=c.name+' | کوانتوم فاکس';
  app.innerHTML=`
    <button id="back">${icon('back')} تغییر درمانگاه</button>
    <div class="heading">${building(i)}<div><h1 tabindex="-1">${c.name}</h1>
      <p>نسخهٔ نمایشی · برنامه و اطلاعات تماس ساختگی است.</p></div></div>
    <div class="columns">
      <section class="panel">
        <h2>${icon('doctor')} برنامهٔ پزشکان</h2>
        <div class="days" role="group" aria-label="انتخاب روز">${Array.from({length:7},(_,n)=>`
          <button data-day="${n}" ${n===0?'aria-current="date"':''} aria-controls="result" aria-label="${['امروز، ','فردا، '][n] || ''}${persianDate(dateAt(n),true)}">
          ${n===0?'امروز':n===1?'فردا':weekday.format(dateAt(n))}<b>${persianDate(dateAt(n))}</b></button>`).join('')}
        </div>
        <div id="result" aria-live="polite" aria-atomic="true"></div>
        <div class="tools"><button id="refresh">${icon('refresh')} بازخوانی نمونه</button>
          <span id="stamp" role="status"></span></div>
      </section>
      <aside>
        <section class="panel notice"><h2>${icon('bell')} اطلاعیه</h2>${c.notice}</section>
        <section class="panel"><h2>${icon('cross')} خدمات دائمی</h2>
          <ul class="services">${c.services.map(x=>`<li>${x}</li>`).join('')}</ul></section>
        <section class="panel"><h2>${icon('pin')} نشانی و تماس</h2>شهر نمونه، ${c.street}
          ${contactPhone()}
        </section>
      </aside>
    </div>`;
  readLocal();
  app.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function selectDay(button) {
  day=Number(button.dataset.day);
  schedule();
  button.scrollIntoView({
    block:'nearest', inline:'center',
    behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}

app.addEventListener('keydown', event => {
  const button=event.target.closest('[data-day]');
  if(!button || event.altKey || event.ctrlKey || event.metaKey) return;
  const cards=button.parentElement.children;
  const index=Number(button.dataset.day);
  // In RTL, the next day is to the left.
  const next={ArrowLeft:index+1, ArrowRight:index-1, Home:0, End:cards.length-1}[event.key];
  if(next===undefined) return;
  event.preventDefault();
  if(cards[next]) {
    cards[next].focus({preventScroll:true});
    selectDay(cards[next]);
  }
});

app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if(!button) return;
  if(button.id==='back') home();
  else if(button.dataset.id !== undefined) dashboard(Number(button.dataset.id));
  else if(button.dataset.day !== undefined) {
    selectDay(button);
  } else if(button.id==='refresh' && button.getAttribute('aria-disabled')!=='true') {
    button.setAttribute('aria-disabled','true');
    readLocal(true);
    setTimeout(()=>button.removeAttribute('aria-disabled'),1500);
  }
});
function checkDay() {
  if(document.hidden) return;
  if(localDay.format(base)!==localDay.format(new Date())) {
    updateDate();
    if(current!==undefined) dashboard(current);
  } else if(current!==undefined && Date.now()-lastRead>=900000) readLocal();
}
document.addEventListener('visibilitychange',checkDay);
setInterval(checkDay,15000);
updateDate();
home();
