import {
  branded,
  masthead,
  signature,
  promo,
  spaFinder,
  chairs,
  shopIntro,
  pupIntro,
} from "./identities.mjs";
import { sampleNumber, cover, phone, phoneDialog, floatingBooking } from "./covers.mjs";
import { editorial } from "./editorial.mjs";
const hrs = (hour) => (hour % 12 || 12) + (hour >= 12 ? " pm" : " am");
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const image = ([name, alt], mini = false, eager = false) =>
  `<img src="assets/${name}.webp" alt="${mini ? "" : alt}" ${mini || !eager ? 'loading="lazy"' : ""}>`;
export const glyph = {
  spa: "",
  barber: "",
  nails: "",
  restaurant: "",
  dog: '<svg viewBox="0 0 36 32" fill="currentColor"><ellipse cx="5" cy="13" rx="4" ry="5"/><ellipse cx="13" cy="6" rx="4" ry="5"/><ellipse cx="23" cy="6" rx="4" ry="5"/><ellipse cx="31" cy="13" rx="4" ry="5"/><path d="M6 25Q6 20 14 14Q18 11 22 14Q30 20 30 25Q30 33 18 29Q6 33 6 25"/></svg>',
  clinic:
    '<svg viewBox="0 0 32 32"><path fill="currentColor" d="M11 1h10v10h10v10H21v10H11V21H1V11h10Z"/></svg>',
  homecare:
    '<svg viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-width="3" d="M2 15 16 3l14 12M6 12v16h20V12"/><path fill="currentColor" d="M16 11Q17 18 23 18 17 19 16 25 15 19 9 18 15 18 16 11"/></svg>',
};
export const sections = ["home", "about", "services", "journal", "visit"];
export const demoUrl = (s, page = "home") => s.id + (page === "home" ? "" : "-" + page) + ".html";
const menuName = (s) => ({ spa: "Treatments", restaurant: "Menu", clinic: "Visits" })[s.id] || "Services";
function navigation(s, page, mini = false) {
  if (branded(s.id)) return masthead(s, mini, sampleNumber(s));
  const pages = [
    ["About", "about"],
    [menuName(s), "services"],
    ["Gallery", "home", "#gallery"],
    ["Journal", "journal"],
    ["Contact", "visit"],
  ];
  const links = pages
    .map(([title, key, hash = ""]) =>
      mini
        ? `<span>${title}</span>`
        : `<a href="${demoUrl(s, key) + hash}" ${page === key && !hash ? 'aria-current="page"' : ""}>${title}</a>`,
    )
    .join("");
  const logo = glyph[s.id] + s.logo;
  return `<div class="d-head">${mini ? `<span class="d-logo">${logo}</span>` : `<a href="${demoUrl(s)}" class="d-logo">${logo}</a>`}
 <div class="d-links">${links}</div>${mini ? "" : phone(s)}${bookButton(s, mini)}</div>
 ${mini ? "" : `<nav aria-label="${s.name}" class="d-mobile">${links}</nav>`}`;
}
function bookButton(s, mini) {
  return mini
    ? `<span class="d-btn">${s.cta}</span>`
    : `<button data-book class="d-btn">${s.id === "spa" ? "Book consultation" : s.cta}</button>`;
}
export function hero(s, mini = false) {
  if (branded(s.id)) return signature(s, mini, sampleNumber(s));
  return cover(s, mini, mini ? navigation(s, "home", true) : "");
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
export function sitePage(s, sites, page = "home") {
  const restaurant = s.id === "restaurant";
  const courseTypes = restaurant ? ["All", ...new Set(s.items.map((row) => row[2]))] : [];
  const inquire = restaurant ? "Private dining inquiry" : "Contact";
  const menu = `<section id="menu" class="section in">
 <div class="eyeline">${s.name}</div>
 <h2>${s.menu}</h2><p class="subtext">${s.intro}</p>
 ${restaurant ? `<div class="courses">${courseTypes.map((c, i) => `<button data-course="${c}" aria-pressed="${i === 0}">${c}</button>`).join("")}</div>` : ""}
 <div class="options">${s.items
   .map(
     (
       [title, price, time, desc],
       i,
     ) => `<article data-type="${time}" ${s.id === "spa" && i === 4 ? 'id="packages"' : s.id === "spa" && i === 5 ? 'id="resets"' : s.id === "nails" && i === 5 ? 'id="pedicure"' : ""}><div><h3>${title}</h3><strong>$${price}</strong></div><p>${desc}</p>
 ${restaurant ? `<small>${time}</small>` : `<div class="option-bottom"><small>${time} minutes</small><button class="under" data-book="${i}" aria-label="Choose ${title}">${s.id === "homecare" ? "Estimate" : "Choose"}</button></div>`}</article>`,
   )
   .join("")}</div>
 <button class="d-btn" data-book>${s.cta}</button></section>`;
  // Avoid reusing the cover, story and feature photos in the same gallery.
  const used = { spa: [0,1], barber: [1,3], nails: [0,3], dog: [1,3], homecare: [2,3] }[s.id] ?? [0,3];
  const gallery = `<section class="section gallery" id="gallery"><div class="in"><div class="eyeline">Gallery</div><h2>${s.galleryTitle}</h2>
 <div class="photos">${s.gallery.filter((_,i)=>!used.includes(i)).map((g, i) => `<button data-pic="${i}" aria-label="Enlarge photo of ${g[1].toLowerCase()}">${image(g)}</button>`).join("")}</div></div></section>`;
  const reviews = `<section class="section in" id="reviews"><div class="eyeline">Sample reviews · Fictional examples</div><h2>Kind words</h2>
 <div class="quotes">${s.reviews.map(([person, words, service]) => `<figure><span aria-label="5 out of 5 stars" role="img">★★★★★</span><blockquote>“${words}”</blockquote><figcaption>${person}<small>${service}</small></figcaption></figure>`).join("")}</div></section>`;
  const faq = `<section id="questions" class="in section questions"><h2>Good to know</h2><div>${s.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`;
  const hours = s.hours
    .map(
      (h, i) => `<div><dt>${weekdays[i]}</dt><dd>${h ? hrs(h[0]) + " – " + hrs(h[1]) : "Closed"}</dd></div>`,
    )
    .join("");
  const locationBlock = `<section class="section visit" id="visit"><div class="in location"><div>
 <div class="eyeline">${s.id === "homecare" ? "Service area" : "Visit us"}</div><h2>${s.area}</h2>
 <p>${s.directions}</p>
 <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.id === "homecare" ? "Temecula and Murrieta, California" : s.area + ", " + s.region)}" target="_blank" rel="noopener noreferrer" class="under">View area on Google Maps</a></div>
 <div><h3>Hours · Pacific time</h3><dl>${hours}</dl></div>
 <div><h3>${inquire}</h3>${branded(s.id) ? phone(s) : ""}<p>${restaurant ? "For parties of seven or more, ask about our private dining room." : "Have a question before you book?"}</p>
 <button class="d-btn" data-book>${s.cta}</button><button class="under" id="ask">Try an inquiry</button></div>
 </div></section>`;
  const e = editorial[s.id];
  const title = {
    home: "Home",
    about: "About us",
    services: menuName(s),
    journal: "Journal",
    visit: "Contact",
  }[page];
  const bannerText = {
    about: e.story,
    services: e.finder,
    journal: e.journal,
    visit:
      s.id === "homecare"
        ? "Let’s plan your clean."
        : restaurant
          ? "Join us for dinner."
          : "Plan your visit.",
  }[page];
  const featureImage = { about: 3, services: 1, journal: 2, visit: 0 }[page];
  const banner =
    page === "home"
      ? ""
      : `<div class="story-hero">
 ${image(s.gallery[featureImage], false, true)}
 <div class="in"><div class="crumbs"><a href="${demoUrl(s)}">Home</a> / ${title}</div><h1>${bannerText}</h1></div>
 </div>`;
  const story = `<section class="in section story">
 <div><div class="eyeline">Our story</div><h2>${s.name}</h2><p>${e.origin}</p>
 <h3 id="team">${e.team}</h3><p>${e.people}</p>
 <a class="under" href="${demoUrl(s, "services")}">${e.finder}</a></div>${image(s.gallery[1])}</section>`;
  const finder = `<section class="finder"><div class="in section">
 <div class="eyeline">${restaurant ? "Seating" : "Find a match"}</div>
 <div class="courses" role="group" aria-label="${e.finder}">${e.paths.map(([name], i) => `<button data-option="${i}" aria-pressed="${i === 0}">${name}</button>`).join("")}</div>
 <div aria-live="polite">${e.paths
   .map(([, idx, copy], i) => {
     const [label, cost, time] = restaurant ? [idx ? "Terrace" : "Dining room", 0, 90] : s.items[idx];
     return `<div class="match" ${i ? "hidden" : ""}><div>
 <h2>${label}</h2><small>${restaurant ? "Up to 6 guests" : (s.id === "clinic" ? "Self-pay " : "") + (["homecare", "dog"].includes(s.id) ? "From " : "") + "$" + cost} · ${time} minutes${s.id === "spa" && idx >= 4 ? " per visit" : ""}</small>
 <p>${copy}</p></div><button data-book="${idx}" class="d-btn">${s.cta}</button></div>`;
   })
   .join("")}</div></div></section>`;
  const journal = `<article class="section in reading"><div class="eyeline">${s.name} · Journal</div>
 ${e.notes.map(([head, para]) => `<h2>${head}</h2><p>${para}</p>`).join("")}
 <a class="under" href="${demoUrl(s, "services")}">${e.finder}</a></article>`;
  const prepare = `<section class="in section prepare">
 <div><div class="eyeline">What to expect</div><h2>${s.id === "homecare" ? "Your first clean" : restaurant ? "An evening with us" : "Your first visit"}</h2></div>
 <ol>${e.arrival.map((item) => `<li>${item}</li>`).join("")}</ol></section>`;
  const feature = `<section class="in section spotlight"><div>${image(s.gallery[3])}</div><div>
 <div class="eyeline">About ${s.name}</div><h2>${e.story}</h2>
 <p>${e.origin}</p><a class="under" href="${demoUrl(s, "about")}">More about us</a>
 </div></section>`;
  const teaser = `<aside class="journal-teaser"><div class="in"><span class="eyeline">From the journal</span><a href="${demoUrl(s, "journal")}">${e.journal}</a></div></aside>`;
  const firstMenu = menu
    .replace(
      '<button class="d-btn" data-book>',
      `<div class="menu-links"><a class="under" href="${demoUrl(s, "services")}">${e.finder}</a><button class="d-btn" data-book>`,
    )
    .replace("</button></section>", "</button></div></section>");
  const homes = {
    spa: () => spaFinder(s) + firstMenu + reviews + faq + teaser + locationBlock + gallery,
    barber: () => shopIntro() + chairs() + gallery + firstMenu + reviews + faq + teaser + locationBlock,
    nails: () => firstMenu + gallery + feature + reviews + faq + teaser + locationBlock,
    dog: () => pupIntro() + gallery + firstMenu + feature + reviews + faq + teaser + locationBlock,
  };
  const body = {
    home: homes[s.id]?.() ?? firstMenu + feature + gallery + reviews + faq + teaser + locationBlock,
    about: story + teaser,
    services: finder + menu + faq,
    journal,
    visit: prepare + locationBlock,
  }[page];
  const ctaTitle = {
    barber: "Find your chair.",
    nails: "Choose a little time for you.",
    restaurant: "A table for two?",
    homecare: "Get a price for your home.",
    clinic: "Find a time that works.",
    dog: "Ready for a fresh trim?",
    spa: "Begin with a quiet moment.",
  }[s.id];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} · ${s.name} · ${s.category} demo by Sova</title>
 <meta name="robots" content="noindex"><meta name="description" content="Explore ${s.name}, a fictional business website built by Sova.">
 <link rel="preload" href="assets/dm.woff2" as="font" type="font/woff2" crossorigin>
 ${s.id === "barber" || s.id === "nails" || s.id === "spa" || restaurant ? `<link rel="preload" href="assets/${s.id === "barber" ? "condensed" : "serif"}.ttf" as="font" type="font/ttf" crossorigin>` : ""}
 ${s.id === "spa" ? `<link rel="preload" as="font" href="assets/bodoni.ttf" type="font/ttf" crossorigin><link rel="preload" as="font" href="assets/bodoni-italic.ttf" type="font/ttf" crossorigin>` : ""}
 <link rel="icon" href="assets/bloopa-tab.svg" type="image/svg+xml" sizes="any"><link rel="stylesheet" href="examples.css"><link rel="stylesheet" href="demo.css"><link rel="stylesheet" href="identities.css"><script src="demo.js" defer></script></head>
 <body class="demo ${s.id} ${page === "home" ? "front" : "subpage"}" data-site="${s.id}">
 <div class="demo-tools">
 <a class="back-library" href="demos.html">← Demos</a><button class="demo-toggle" aria-expanded="false" aria-controls="demo-choices" aria-label="Switch demo">More <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true"><path d="M1 8L7 2l6 6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button>
 <div id="demo-choices" hidden><strong>${s.name}</strong><p>This is a sample site. Reviews, prices and bookings are fictional.</p>
 <label>Switch demo<select id="switcher">${sites.filter(o=>o.id!=="homecare" || s.id==="homecare").map((o) => `<option value="${o.id}.html" ${s === o ? "selected" : ""}>${o.category}</option>`).join("")}</select></label>
 <a href="demos.html">All demos</a><a href="demos.html?example=${s.id}#preview">Get a free preview</a>
 </div></div>
 ${branded(s.id) ? "" : floatingBooking(s)}
 <main>
 ${page === "home" && s.id === "spa" ? promo(false) : ""}
 <div class="site-nav example">${navigation(s, page)}</div>
 ${page === "home" ? `<div class="example" id="start">${hero(s)}</div>` : banner}
 ${body}
 <section class="closing section"><div class="in"><div class="eyeline">${s.name}</div><h2>${ctaTitle}</h2>
 ${bookButton(s)}<a href="${demoUrl(s, "visit")}#visit" class="under">${s.id === "homecare" ? "Hours & service area" : "Hours & directions"}</a></div></section>
 </main>
 <footer><div class="in">
 <div><strong>${s.name}</strong><p>Fictional business by Sova. <br>Reviews and bookings are examples.</p></div>
 <div><strong>Explore</strong><a href="${demoUrl(s)}">Home</a><a href="${demoUrl(s, "about")}">About us</a><a href="${demoUrl(s, "journal")}">Journal</a></div>
 <div><strong>Plan ahead</strong><a href="${demoUrl(s, "services")}">${menuName(s)}</a><a href="${demoUrl(s)}#gallery">Gallery</a><a href="${demoUrl(s)}#reviews">Reviews</a></div>
 <div><strong>Get in touch</strong>${branded(s.id) && !["home", "visit"].includes(page) ? phone(s) : ""}<a href="${demoUrl(s, "visit")}">Contact</a><a href="${demoUrl(s)}#questions">FAQ</a><button data-book>${s.cta}</button></div>
 <a href="demos.html" class="under">See all demos</a></div></footer>
 ${phoneDialog(s, hours)}${choices(s)}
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
