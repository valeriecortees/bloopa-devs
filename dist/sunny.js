const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const {services,hours,sizes,level} = JSON.parse($('#config').textContent);
const instant = level !== 'Starter', pro = level === 'Pro';
const form = $('#builder'), f = form.elements, dlg = $('#flow'), steps = $('#steps');
const extra = [['oven','Inside oven',30,30],['fridge','Inside fridge',25,30],['linen','Fresh linens',15,15]];
const discounts = [0,15,10,5], cycles = ['One visit','Weekly','Every two weeks','Monthly'];
const money = value => '$' + (Number.isInteger(value) ? value : value.toFixed(2));
const mins = value => Math.floor(value/60)+' hr'+(value%60?' '+value%60+' min':'');
const row = (label,amount) => `<div class="line"><span>${label}</span><b>${amount}</b></div>`;
const city = () => ['Temecula','Murrieta'][+f.city.value];
const service = () => services[+f.service.value];
const callback = () => +f.callback.value?'Noon–6 pm':'8 am–noon';
const params = new URLSearchParams(location.search);
for(const name of ['city','service','size','cycle','oven','fridge','linen','callback']){
  const field=f.namedItem(name);
  if(!field || !params.has(name))continue;
  const value=params.get(name);
  if(field.type==='checkbox') field.checked=value==='1';
  else if([...form.querySelectorAll('[name="'+name+'"]')].some(el=>
    el.options?[...el.options].some(o=>o.value===value):el.value===value)) field.value=value;
}
function quote(){
  const [name,price,time]=service(), index=+f.size.value;
  const rate=discounts[+f.cycle.value], base=price+[0,25,60,100][index];
  const savings=base*rate/100;
  let total=base-savings, duration=time+30*index;
  let detail=row(name,money(price))+row(sizes[index],index?'+'+money(base-price):'Included');
  if(rate) detail+=row(cycles[+f.cycle.value]+' · '+rate+'% off','−'+money(savings));
  if(pro) for(const [id,label,cost,minutes] of extra){
    if(f[id].checked && !f[id].disabled){
      detail+=row(label,'+'+money(cost)); total+=cost; duration+=minutes;
    }
  }
  return {total,duration,detail};
}
let dayIndex=0,timeValue=null;
function refresh(){
  dayIndex=0; timeValue=null;
  if(instant){
    const standard=+f.service.value===0;
    $('#recurring').hidden=!standard;
    if(!standard) f.cycle.value='0';
    if(pro) for(const [id] of extra){
      const el=f[id], included=+f.service.value===2;
      el.disabled=included;
      el.closest('label').hidden=included;
    }
    if(pro) $('.extras').hidden=+f.service.value===2;
    const {detail,total,duration}=quote();
    $('#totals').innerHTML=detail+`<div class="amount">${money(total)} <span>per visit</span></div><p>${cycles[+f.cycle.value]} · About ${mins(duration)}</p>`+
      (+f.service.value===2?'<p>Includes appliance interiors in an empty home.</p>':'');
  }else{
    $('#totals').innerHTML=row('Service',service()[0])+row('City',city())+row('Callback',callback())+
      `<div class="amount"><span>From</span> ${money(service()[1])}</div><p>We’ll confirm your home size and final quote by phone.</p>`;
  }
  // Carry only demo selections when comparing the same home across tiers.
  for(const a of $$('[data-tier]')){
    const url=new URL(a.href);
    for(const name of ['city','service','size','cycle','oven','fridge','linen','callback']){
      const el=f.namedItem(name);
      if(el) url.searchParams.set(name,el.type==='checkbox'?Number(el.checked&&!el.disabled):el.value);
      else if(params.has(name)&&/^[0-3]$/.test(params.get(name))) url.searchParams.set(name,params.get(name));
    }
    a.href=url.href;
  }
}
function scrollState(){
  $('.site-nav').classList.toggle('scrolled',scrollY>32);
  const anchor=['plan','menu','about'].find(id=>document.getElementById(id).getBoundingClientRect().top<innerHeight*.55);
  const target=anchor?'#'+anchor:'';
  for(const a of $$('[data-tier]')){
    if(a.hash!==target) a.hash=target;
  }
}
addEventListener('scroll',scrollState,{passive:true});
addEventListener('pageshow',()=>{refresh();scrollState()});
form.onchange=refresh;
refresh();scrollState();
function toForm(){
  $('#plan').scrollIntoView({block:'start'});
  $('#plan h2').focus({preventScroll:true});
}
for(const el of $$('[data-start]')) el.onclick=toForm;
for(const btn of $$('[data-service],[data-city]'))btn.onclick=()=>{
  if(btn.hasAttribute('data-service')) f.service.value=btn.dataset.service;
  else f.city.value=btn.dataset.city;
  refresh();toForm();
};
const pacific=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric'});
const dayLabel=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'});
function openings(){
  const today=Object.fromEntries(pacific.formatToParts(new Date()).map(p=>[p.type,p.value]));
  const days=[];
  const {duration}=quote();
  for(let i=1;days.length<12&&i<28;i++){
    const d=new Date(Date.UTC(+today.year,+today.month-1,+today.day+i));
    const hoursToday=hours[d.getUTCDay()];
    if(!hoursToday)continue;
    const slots=[];
    const from=Math.max(hoursToday[0],8 + Number(f.city.value));
    for(let hour=from; hour*60+duration<=hoursToday[1]*60;hour++){
      if((hour+d.getUTCDate()+Number(f.city.value))%4!==0)
        slots.push((hour%12||12)+(hour<12?' am':' pm'));
    }
    if(slots.length)days.push({label:dayLabel.format(d),slots});
  }
  return days;
}
function show(heading,content){
  $('#dialog-heading').textContent=heading;
  steps.innerHTML=content;
  if(!dlg.open)dlg.showModal();
  $('#dialog-heading').focus({preventScroll:true});
  dlg.scrollTop=0;
}
const edit='<button class="under" data-edit>Edit details</button>';
const testGuest='<p class="guest">Sample customer · Alex Morgan<br>(951) 555-0142 · alex@example.com</p>';
const endLink=`<a class="d-btn" href="index.html?tier=${level}#preview">Get my own free preview ↗</a>`;
let days=[];
function selectDay(){
  const start = Math.floor(dayIndex/6)*6;
  const dates = days.slice(start,start+6);
  const choose = pro
    ? `<fieldset id="open-days">
        <legend>Visit date</legend>
        <div class="choices dates">${dates.map((d,i)=>{
          const [day,month,date] = d.label.replace(',','').split(' ');
          return `<label><input type="radio" name="visit" value="${start+i}" aria-label="${d.label}" ${start+i===dayIndex?'checked':''}><span>${day}<b>${date}</b>${month}</span></label>`;
        }).join('')}</div>
        <button type="button" class="under" data-shift>${start?'← Earlier dates':'Later dates →'}</button>
      </fieldset>
      <fieldset><legend id="time-title">Available starts · Pacific time</legend><div id="times" class="choices"></div></fieldset>`
    : `<label>Visit date<select id="day">${days.map((d,i)=>`<option value="${i}" ${i===dayIndex?'selected':''}>${d.label}</option>`).join('')}</select></label>
      <p>Sunnyday will confirm a time after reviewing your request.</p>`;
  const info = quote();
  show(pro?'Choose a time':'Request a date',`
    <p>${city()} · ${service()[0]} · ${money(info.total)}<br>Allow ${mins(info.duration)} for this visit.</p>
    ${choose}
    <button class="d-btn" data-review>Review ${pro?'booking':'request'} →</button>${edit}`);
  function updateTimes(){
    const slots=days[dayIndex].slots;
    if(!slots.includes(timeValue)) timeValue=slots[0];
    $('#time-title').textContent = days[dayIndex].label + ' · Pacific time';
    $('#times').innerHTML=slots.map(time=>`<label><input type="radio" name="time" value="${time}" ${time===timeValue?'checked':''}><span>${time}</span></label>`).join('');
    $('#times').onchange=e=>{timeValue=e.target.value};
  }
  if(pro){
    $('#open-days').onchange=e=>{
      dayIndex=Number(e.target.value);
      timeValue=null;
      updateTimes();
    };
    $('[data-shift]').onclick=()=>{
      dayIndex=start?0:6;
      timeValue=null;
      selectDay();
      $('#open-days input:checked').focus({preventScroll:true});
    };
    updateTimes();
  } else $('#day').onchange=e=>{dayIndex=Number(e.target.value)};
}
function review(){
  const info=instant?quote():null;
  const visit=instant?days[dayIndex].label+(pro?' · '+timeValue+' PT':' requested'):callback()+' PT';
  show(pro?'Review your booking':'Review your request',
    row('Area',city())+ (instant?info.detail+row('Schedule',cycles[+f.cycle.value])+row('Visit',visit)+row(mins(info.duration),money(info.total)+' per visit'):
      row('Service',service()[0])+row('Callback',visit))+
    testGuest+'<p>This demo won’t send a message or reserve a time.</p>'+
    '<button class="d-btn" data-complete>Confirm sample '+(pro?'booking':'request')+'</button>'+
    (instant?'<button class="under" data-date>Change '+(pro?'date or time':'date')+'</button>':'')+edit);
}
form.onsubmit=e=>{
  e.preventDefault();
  if(!instant) return review();
  days=openings();
  if(!days.length){
    show('No upcoming openings','<p>Try another area or a shorter service.</p>'+edit);
    return;
  }
  if(dayIndex>=days.length) dayIndex=0;
  selectDay();
};
dlg.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-close')||b.hasAttribute('data-edit'))dlg.close();
  if(b.hasAttribute('data-date'))selectDay();
  if(b.hasAttribute('data-review'))review();
  if(b.hasAttribute('data-complete')){
    const recap=instant?days[dayIndex].label+(pro?' at '+timeValue+' PT':' requested')+' · '+money(quote().total)+'/visit':'Callback · '+callback()+' PT';
    show(pro?'Sample booking complete':'Sample request complete',
      `<p><b>${service()[0]} · ${city()}</b><br>${recap}</p>
      <p>Nothing was sent or booked. Want your customers to have this experience on your website?</p>
      ${endLink}<button class="under" data-close>Keep exploring</button>`);
  }
};
for(const b of $$('[data-phone]'))b.onclick=()=>{
  show('(951) 555-0150','<p>This is a sample number. Sunnyday takes calls on weekdays from 8 am to 6 pm and Saturdays from 9 am to 5 pm, Pacific time.</p><button class="d-btn" data-close>Try the '+(instant?'estimate':'callback form')+'</button>');
  $('#steps button').onclick=()=>{dlg.close();toForm()};
};
