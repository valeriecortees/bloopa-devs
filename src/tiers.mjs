// Each tier is a self-contained customer journey for the same fictional business.
import { glyph } from "./template.mjs";
import { cover, phone, sampleNumber } from "./covers.mjs";

const levels = ["Starter","Growth","Pro"];
const slug = level => "sunny-" + level.toLowerCase() + ".html";
const servicePhotos = [1,3,0];
const picks = (name, label, options) => `<label>${label}<select name="${name}">${options.map((s,i)=>`<option value="${i}">${s}</option>`).join("")}</select></label>`;
const choices = (name, title, options) => `<fieldset><legend>${title}</legend><div class="choices">${options.map((label,i)=>`<label><input type="radio" name="${name}" value="${i}" ${i===0?'checked':''}><span>${label}</span></label>`).join("")}</div></fieldset>`;
export function tiers(site,save) {
  const services=site.items.slice(0,3);
  levels.forEach((level,i)=>{
    const instant=i>0, pro=i===2;
    const action=["Request a call","Get an estimate","Get an estimate"][i];
    const title=["Request a callback","Estimate your clean","Plan your visit"][i];
    const hero=cover({...site,cta:action},false,"").replace('data-book','data-start')
      .replace('Choose the rooms you need cleaned and how often you’d like us to come. Get an estimate before you pick a date. We bring the supplies.',[
        'One-time and recurring home cleaning in Temecula and Murrieta. Tell us what you need and we’ll call with a quote. We bring the supplies.',
        'Choose your service, home size and cleaning schedule. See your price per visit before you request a date. We bring the supplies.',
        'Choose the rooms you need cleaned and how often you’d like us to come. Get an estimate before you pick a date. We bring the supplies.'
      ][i]);
    const nav=`<a href="#about">About</a><a href="#menu">Services</a><a href="#plan">${instant?"Estimate":"Callback"}</a><a href="#questions">FAQ</a><a href="#contact">Contact</a>`;
    save(slug(level).slice(0,-5),`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sunnyday Cleaning · ${level} demo by Sova</title>
<meta name="robots" content="noindex">
<link rel="icon" href="assets/bloopa-tab.svg"><link rel="preload" href="assets/room.webp" as="image">
<link rel="stylesheet" href="examples.css"><link rel="stylesheet" href="demo.css"><link rel="stylesheet" href="sunny.css">
<script src="sunny.js" type="module"></script></head>
<body class="demo front homecare" data-level="${i}" id="top">
<nav class="compare" aria-label="Compare Sova demos">
  <a href="pricing.html#pricing" class="back">← Pricing</a>
  <div>${levels.map((v,j)=>`<a href="${slug(v)}" data-tier ${i===j?'aria-current="page"':''}>${v}</a>`).join('')}</div>
  <a class="preview" href="index.html?tier=${level}#preview"><span>Get my free </span>preview ↗</a>
</nav>
<main>
<header class="site-nav example"><div class="d-head">
<a href="#top" class="d-logo">${glyph.homecare}Sunnyday</a>
<nav class="d-links" aria-label="Sunnyday">${nav}</nav>
${phone(site)}<a class="d-btn" href="#plan">${action}</a></div>
<nav class="d-mobile" aria-label="Sunnyday mobile">${nav}</nav></header>
<div class="example">${hero}</div>
<section id="about" class="in welcome">
  <div><div class="eyeline">Sunnyday Cleaning</div><h2>Your home, on<br>your schedule.</h2></div>
  <p>Start with the kitchen and bathrooms, or have us clean the whole house. Tell us which rooms need an extra pass and where the dog likes to nap. You can leave us a key or meet us at the door.</p>
</section>
<section id="menu" class="in jobs">
  <h2>Choose your clean.</h2>
  <div class="services">${services.map(([name,price,,desc],j)=>{
    const [img,alt]=site.gallery[servicePhotos[j]];
    return `<article><img src="assets/${img}.webp" alt="${alt}" loading="lazy"><h3>${name}</h3><p>${desc}</p><button data-service="${j}" aria-label="${name} from $${price}">From $${price} <span aria-hidden="true">↗</span></button></article>`;
  }).join("")}</div>
</section>
<section id="plan" class="planner section">
  <div class="in">
  <div class="eyeline">Interactive demo · ${level}</div>
  <h2 tabindex="-1">${title}.</h2>
  <p>${["Choose a service and the best time to reach you.","Change the home size or visit frequency to compare prices.","Customize the clean, then choose an open time in your area."][i]}</p>
  <form id="builder">
    <div class="fields">
    ${choices('city','Service area',['Temecula','Murrieta'])}
    ${picks('service','Cleaning service',services.map(v=>v[0]))}
    ${instant?`
      ${picks('size','Home size',site.options)}
      <div id="recurring">${choices('cycle','How often?',['Once','Weekly<small>Save 15%</small>','Every 2 weeks<small>Save 10%</small>','Monthly<small>Save 5%</small>'])}</div>
    ` : choices('callback','Best time to call · Pacific time',['Morning','Afternoon'])}
    ${pro?`<fieldset class="extras"><legend>Extra care</legend>
      <label><input type="checkbox" name="oven">Inside the oven <span>+$30</span></label>
      <label><input type="checkbox" name="fridge">Inside the fridge <span>+$25</span></label>
      <label><input type="checkbox" name="linen">Change bed linens <span>+$15</span></label>
    </fieldset>`:''}
    </div>
    <aside class="quote">
      <div class="topline"><h3>${instant?'Your estimate':'Your request'}</h3>${glyph.homecare}</div>
      <div id="totals" aria-live="polite" aria-atomic="true"></div>
      <button class="d-btn" type="submit">${['Review request','Request a visit','See available times'][i]} <span aria-hidden="true">→</span></button>
      <small>Sample details only. No payment or real booking.</small>
    </aside>
  </form>
  </div>
</section>
${pro?`<section class="in service-area section" id="routes"><div class="eyeline">Local schedules</div><h2>When are we in your neighborhood?</h2>
<div class="routes"><article><h3>Temecula</h3><p>Old Town, Redhawk and Wolf Creek. Our weekday route starts at 8 am.</p><button data-city="0">Find a Temecula time →</button></article><article><h3>Murrieta</h3><p>Bear Creek, Alta Murrieta and the Golden Triangle. Weekday appointments start at 9 am.</p><button data-city="1">Find a Murrieta time →</button></article></div></section>`:''}
<section class="in section questions" id="questions"><h2>Before we arrive</h2><div>
<details><summary>What should I put away?</summary><p>Clear personal items from floors and counters. Leave fresh linens out if you’ve arranged a bed change.</p></details>
<details><summary>How do repeat visits work?</summary><p>Standard cleaning is 15% less each week, 10% less every two weeks or 5% less monthly. Discounts apply to the cleaning price before extras.</p></details>
<details><summary>Can I book a move-out clean?</summary><p>Yes. Schedule after your furniture is out so we can reach cabinet interiors and floors. Appliance interiors are included.</p></details>
</div></section>
<section class="closing section" id="contact"><div class="in"><div class="eyeline">Temecula &amp; Murrieta</div><h2>Talk to Sunnyday.</h2><p>Monday–Friday 8 am–6 pm · Saturday 9 am–5 pm</p><button class="d-btn" data-start>${action}</button><button class="under" data-phone>${sampleNumber(site)}</button></div></section>
</main>
<footer class="sunfoot">Sunnyday is a fictional business. <a href="demos.html">See all Sova demos →</a></footer>
<dialog id="flow" aria-labelledby="dialog-heading"><button class="dismiss" aria-label="Close" data-close>×</button>
<div class="eyeline">Sunnyday · Sample visit</div><h2 id="dialog-heading" tabindex="-1"></h2><div id="steps"></div></dialog>
<script type="application/json" id="config">${JSON.stringify({services,hours:site.hours,sizes:site.options,level})}</script>
</body></html>`);
  });
}
