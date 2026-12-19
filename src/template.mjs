const hrs = (hour) => (hour % 12 || 12) + (hour >= 12 ? " pm" : " am");
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const image = ([name, alt], mini = false, eager = false) =>
  `<img src="assets/${name}.webp" alt="${mini ? "" : alt}" ${mini || !eager ? 'loading="lazy"' : ""}>`;
const glyph = {
  barber: "",
  nails: "",
  restaurant: "",
  dog: '<svg viewBox="0 0 36 32" fill="currentColor"><ellipse cx="5" cy="13" rx="4" ry="5"/><ellipse cx="13" cy="6" rx="4" ry="5"/><ellipse cx="23" cy="6" rx="4" ry="5"/><ellipse cx="31" cy="13" rx="4" ry="5"/><path d="M6 25Q6 20 14 14Q18 11 22 14Q30 20 30 25Q30 33 18 29Q6 33 6 25"/></svg>',
  clinic:
    '<svg viewBox="0 0 32 32"><path fill="currentColor" d="M11 1h10v10h10v10H21v10H11V21H1V11h10Z"/></svg>',
  homecare:
    '<svg viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-width="3" d="M2 15 16 3l14 12M6 12v16h20V12"/><path fill="currentColor" d="M16 11Q17 18 23 18 17 19 16 25 15 19 9 18 15 18 16 11"/></svg>',
};
export function hero(s, mini = false) {
  const label = (title, hash, cls = "") =>
    mini ? `<span class="${cls}">${title}</span>` : `<a class="${cls}" href="#${hash}">${title}</a>`;
  const book = mini
    ? `<span class="d-btn">${s.cta}</span>`
    : `<button data-book class="d-btn">${s.cta}</button>`;
  const title = mini ? "div" : "h1";
  const menu = s.id === "restaurant" ? "Menu" : s.id === "clinic" ? "Visits" : "Services";
  const serviceLinks =
    label(menu, "menu") + label("Gallery", "gallery") + label("Reviews", "reviews") + label("Visit", "visit");
  return `<div class="d-hero">
 <div class="d-head">
 ${label(glyph[s.id] + s.logo, "start", "d-logo")}
 <div class="d-links">${serviceLinks}</div>${book}</div>
 ${mini ? "" : `<nav aria-label="${s.name}" class="d-mobile">${serviceLinks}</nav>`}
 <div class="d-stage">
 <div class="d-copy">
 <div class="d-eyebrow">${s.tag}</div>
 <${title} class="d-title">${s.title}</${title}>
 <div class="d-blurb">${s.description}</div>
 <div class="d-buttons">${book}${label(s.link, "menu", "d-outline")}</div>
 <div class="d-proof">${label('<span class="stars" aria-hidden="true">★★★★★</span> Sample reviews', "reviews")}</div>
 </div>
 <div class="d-image">${image(s.gallery[0], mini, true)}${s.id === "homecare" ? image(s.gallery[1], mini, true) + image(s.gallery[2], mini, true) : ""}</div>
 </div></div>`;
}
function choices(s) {
  const restaurant = s.id === "restaurant";
  return `<dialog id="booking" aria-labelledby="book-title">
 <button class="dismiss" data-close aria-label="Close booking">×</button><div class="eyeline">Interactive demo · ${s.name}</div>
 <h2 id="book-title" tabindex="-1">${s.cta}</h2>
 <form id="plan" method="dialog">
 <label>${restaurant ? "Seating area" : s.id === "clinic" ? "Visit type" : "Service"}<select name="service">${restaurant ? "<option>Dining room</option><option>Terrace</option>" : s.items.map(([name, price, length], i) => `<option value="${i}" data-cost="${price}" data-duration="${length}">${name} · $${price}</option>`).join("")}</select></label>
 <label id="variation">${s.option}<select name="variant">${s.options.map((o, i) => `<option ${restaurant && i === 1 ? "selected" : ""}>${o}</option>`).join("")}</select></label>
 ${s.extra ? `<label id="extra"><input type="checkbox" name="addon" data-cost="${s.extra[1]}" data-duration="${s.extra[2]}"> ${s.extra[0]} · +$${s.extra[1]}</label>` : ""}
 ${s.id === "homecare" ? `<label id="frequency">Frequency<select name="repeat"><option>One visit</option><option>Every week · 15% off</option><option>Every two weeks · 10% off</option><option>Every month · 5% off</option></select></label>` : ""}
 <div class="timing"><label>Date<select name="date"></select></label><label>Time (Pacific)<select name="time"></select></label></div>
 <div role="status" id="estimate"></div>
 <button type="submit" class="d-btn">Review details</button>
 <p>This is a fictional business. All prices and times are examples. Nothing will be booked.</p>
 </form>
 <div id="recap" hidden><p id="summary"></p><p>Sample guest · Alex Morgan<br>alex@example.com</p>
 <button id="complete" class="d-btn">Finish demo</button><button id="revise" class="under">Edit details</button></div>
 <div id="result" hidden><p id="receipt"></p><p>No request was sent and no time was reserved.</p><a class="d-btn" href="demos.html?example=${s.id}#preview">Get my own free site preview</a><button class="under" data-close>Keep exploring</button></div>
 </dialog>`;
}
export function sitePage(s, sites) {
  const restaurant = s.id === "restaurant";
  const courseTypes = restaurant ? ["All", ...new Set(s.items.map((row) => row[2]))] : [];
  const inquire = restaurant ? "Private dining inquiry" : "Contact";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${s.name} · ${s.category} demo by Clute Devs</title>
 <meta name="robots" content="noindex"><meta name="description" content="Explore ${s.name}, a fictional ${s.category.toLowerCase()} demo by Clute Devs.">
 <link rel="preload" href="assets/dm.woff2" as="font" type="font/woff2" crossorigin>
 ${s.id === "barber" || s.id === "nails" || restaurant ? `<link rel="preload" href="assets/${s.id === "barber" ? "condensed" : "serif"}.ttf" as="font" type="font/ttf" crossorigin>` : ""}
 <link rel="icon" href="assets/cloud.svg"><link rel="stylesheet" href="examples.css"><link rel="stylesheet" href="demo.css"><script src="demo.js" defer></script></head>
 <body class="demo ${s.id}" data-site="${s.id}">
 <header class="demoTop"><a href="demos.html"><img src="assets/cloud.svg" width="27" height="21" alt="">All demos</a>
 <select id="switcher" aria-label="Choose a website demo">${sites.map((o) => `<option value="${o.id}.html" ${s === o ? "selected" : ""}>${o.category}</option>`).join("")}</select>
 <a href="demos.html?example=${s.id}#preview">Free preview</a></header>
 <main>
 <div class="example" id="start">${hero(s)}</div>
 <section id="menu" class="section in">
 <div class="eyeline">${s.name}</div>
 <h2>${s.menu}</h2><p class="subtext">${s.intro}</p>
 ${restaurant ? `<div class="courses">${courseTypes.map((c, i) => `<button data-course="${c}" aria-pressed="${i === 0}">${c}</button>`).join("")}</div>` : ""}
 <div class="options">${s.items
   .map(
     (
       [title, price, time, desc],
       i,
     ) => `<article data-type="${time}"><div><h3>${title}</h3><strong>$${price}</strong></div><p>${desc}</p>
 ${restaurant ? `<small>${time}</small>` : `<div class="option-bottom"><small>${time} minutes</small><button class="under" data-book="${i}" aria-label="Choose ${title}">${s.id === "homecare" ? "Estimate" : "Choose"}</button></div>`}</article>`,
   )
   .join("")}</div>
 <button class="d-btn" data-book>${s.cta}</button></section>
 <section class="section gallery" id="gallery"><div class="in"><div class="eyeline">Gallery</div><h2>${s.galleryTitle}</h2>
 <div class="photos">${[...s.gallery.slice(1), s.gallery[0]].map((g, i) => `<button data-pic="${i}" aria-label="Enlarge photo of ${g[1].toLowerCase()}">${image(g)}</button>`).join("")}</div></div></section>
 <section class="section in" id="reviews"><div class="eyeline">Sample reviews · Fictional examples</div><h2>Kind words</h2>
 <div class="quotes">${s.reviews.map(([person, words, service]) => `<figure><span aria-label="5 out of 5 stars" role="img">★★★★★</span><blockquote>“${words}”</blockquote><figcaption>${person}<small>${service}</small></figcaption></figure>`).join("")}</div></section>
 <section class="in section questions"><h2>Good to know</h2><div>${s.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>
 <section class="section visit" id="visit"><div class="in location"><div>
 <div class="eyeline">${s.id === "homecare" ? "Service area" : "Visit us"}</div><h2>${s.area}</h2>
 <p>${s.directions}</p>
 <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.id === "homecare" ? "Temecula and Murrieta, California" : s.area + ", " + s.region)}" target="_blank" rel="noopener noreferrer" class="under">View area on Google Maps</a></div>
 <div><h3>Hours · Pacific time</h3><dl>${s.hours.map((h, i) => `<div><dt>${weekdays[i]}</dt><dd>${h ? hrs(h[0]) + " – " + hrs(h[1]) : "Closed"}</dd></div>`).join("")}</dl></div>
 <div><h3>${inquire}</h3><p>${restaurant ? "For parties of seven or more, ask about our private dining room." : "Have a question before you book?"}</p>
 <button class="d-btn" data-book>${s.cta}</button><button class="under" id="ask">Try an inquiry</button></div>
 </div></section>
 </main>
 <footer><div class="in"><div><strong>${s.name}</strong><p>A fictional website by Clute Devs. All reviews and bookings are examples.</p></div><a href="demos.html" class="under">See all demos</a></div></footer>
 ${choices(s)}
 <dialog id="photo" aria-label="Photo viewer"><button class="dismiss" aria-label="Close gallery" data-close>×</button><img alt=""><div class="pic-controls"><button id="prev">Previous</button><span role="status"></span><button id="next">Next</button></div></dialog>
 <dialog id="inquire" aria-labelledby="question"><button class="dismiss" data-close aria-label="Close inquiry">×</button>
 <div class="eyeline">Sample inquiry</div><h2 id="question">${inquire}</h2>
 <form id="message" method="dialog">
 <p>This form is a simulation. Use only the example details provided.</p>
 <label>Name<input readonly value="Alex Morgan"></label><label>Email<input readonly value="alex@example.com"></label>
 <label>Message<select aria-label="Choose a sample message">${[restaurant ? "Can I reserve a room for 12?" : "Do you have openings next week?", s.faq[1][0], s.faq[2][0]].map((x) => `<option>${x}</option>`).join("")}</select></label>
 <button class="d-btn">Try sending</button></form><p id="sent" hidden role="status">Demo complete. Your sample inquiry stayed on this device. Nothing was sent.</p></dialog>
 <script type="application/json" id="hours">${JSON.stringify(s.hours)}</script>
 </body></html>`;
}
