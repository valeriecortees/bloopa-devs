// Use the same content and pricing in every edition.
export function tiers(site, save) {
  const photo = i => '<img src="assets/'+site.gallery[i][0]+'.webp" alt="'+site.gallery[i][1]+'">';
  const menu = site.items.slice(0,3).map(([name,price,,copy])=>`<article><h2>${name} · from $${price}</h2><p>${copy}</p></article>`).join('');
  const quote = `<form id="quote"><label>Service<select id="service">${site.items.slice(0,3).map(([name,price])=>`<option value="${price}">${name}</option>`).join('')}</select></label>
  <label>Home size<select id="size">${site.options.map((v,i)=>`<option value="${[0,25,60,100][i]}">${v}</option>`).join('')}</select></label>
  <label>Frequency<select id="frequency"><option value="1">Once</option><option value=".85">Weekly</option><option value=".9">Every two weeks</option><option value=".95">Monthly</option></select></label>
  <output aria-live="polite"></output></form>
  <script>
  const form=document.querySelector('#quote'), [service,size,freq]=form.querySelectorAll('select');
  function estimate(){
    freq.disabled=service.selectedIndex!==0;
    if(freq.disabled)freq.selectedIndex=0;
    form.querySelector('output').textContent='$'+((+service.value + +size.value)*+freq.value).toFixed(2)+' per visit';
  }
  form.onchange=estimate; estimate();
  </script>`;
  const pages=[
    ['Home','A clean home. A free weekend.',site.description,2],
    ['Services','Choose a clean','Prices start with a one-bedroom, one-bath home.',0,menu],
    ['Contact','Plan a visit','Serving Temecula and Murrieta. Try the form using the sample details below.',3,`<a href="tel:+19515550125">Call (951) 555-0125</a><form onsubmit="event.preventDefault();this.querySelector('output').textContent='Demo complete. No message was sent.'"><label>Name<input readonly value="Alex Morgan"></label><label>Email<input readonly value="alex@example.com"></label><label>Request<select><option>First available visit</option><option>Recurring service</option></select></label><button>Try inquiry</button><output aria-live="polite"></output></form>`],
    ['Estimate','Estimate your visit','Recurring discounts apply to standard cleans only.',1,quote],
    ['Deep clean','Beyond the weekly routine','A deep clean adds baseboards, handles and door frames to the standard checklist. Allow about three and a half hours for a one-bedroom home. Clear counters and window ledges before we arrive.',0],
    ['Gallery','Room by room','From kitchen counters to the last slat on the blinds.',3,`<div class="gallery">${photo(1)}${photo(2)}${photo(0)}</div>`],
    ['Temecula','Cleaning in Temecula','Moving out of Old Town? Schedule after the truck leaves so the team can reach drawers and appliance interiors. Empty-home visits start at $230.',2],
    ['Murrieta','Cleaning in Murrieta','For an occupied Murrieta home, start with a deep clean, then switch to recurring maintenance. A weekly standard clean for three bedrooms and two baths is $144.50 per visit.',1],
    ['Reviews','Notes from neighbors','Sample customer reviews',0,'<blockquote>“They got the dust out of every blind before our walkthrough.” — Lee, Temecula</blockquote><blockquote>“A recurring slot means I can plan around the dog walker.” — Sam, Murrieta</blockquote>'],
    ['Journal','The night before a clean','Leave fresh sheets out for beds you want changed. Put away mail and medication, then set aside fragile items. Point out surfaces that need special care before the crew unpacks.',3]
  ];
  const levels=['Starter','Growth','Pro'];
  levels.forEach((level,i)=>{
    const list=pages.slice(0,[3,6,10][i]);
    const url=(tier,n)=>'sunny-'+tier.toLowerCase()+(n?'-'+n:'')+'.html';
    list.forEach(([name,title,copy,img,extra],n)=>{
      const link=(tier,j,label)=>`<a href="${url(tier,j)}" ${tier===level&&n===j?'aria-current="page"':''}>${label}</a>`;
      save(url(level,n).slice(0,-5),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name} | Sunnyday Cleaning · ${level}</title><link rel="stylesheet" href="sunny.css"></head><body>
      <aside><a href="pricing.html#pricing">← Pricing</a><a href="demos.html">All demos</a><strong>${level} · ${list.length} pages</strong>${levels.map((t,k)=>link(t,n<[3,6,10][k]?n:0,t)).join('')}</aside>
      <header>☀ Sunnyday Cleaning<nav>${list.map(([label],j)=>link(level,j,label)).join('')}</nav></header>
      <main><section><small>TEMECULA &amp; MURRIETA</small><h1>${title}</h1><p>${n===0&&!i?'One-time and recurring home cleaning across Temecula and Murrieta. Call for a quote.':copy}</p>${extra||''}
      <div class="cta">${n===2?'':i&&n!==3?link(level,3,'Get an estimate'):link(level,2,'Contact us')}</div></section>${photo(img)}</main>
      <footer>Sova · Sunnyday Cleaning · Fictional ${level} demo · No requests are sent.</footer></body></html>`);
    });
  });
}
