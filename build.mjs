// Build the static agency and demo pages from their shared parts.
import fs from "node:fs";
import { showcase } from "./src/showcase.mjs";
import { sites } from "./src/businesses.mjs";
import { hero, sitePage, demoUrl, sections } from "./src/template.mjs";
const part = (name) => fs.readFileSync(new URL("./src/" + name + ".html", import.meta.url), "utf8");
const save = (name, data) =>
  fs.writeFileSync(
    new URL("./dist/" + name + ".html", import.meta.url),
    data.replace(/[ \t]+$/gm, "").trim() + "\n",
  );
const nav = {
  services: "Services",
  process: "How it works",
  pricing: "Pricing",
  demos: "Demos",
  about: "About",
  faq: "FAQ",
};
const header = (page) => `<header><div class="wrap bar">
<a class="brand" href="./"><img width="39" height="29" src="assets/wave.svg" alt="">Clute Devs</a>
<nav id="navigation" aria-label="Main">${Object.entries(nav)
  .map(([id, title]) => `<a href="${id}.html" ${page === id ? 'aria-current="page"' : ""}>${title}</a>`)
  .join("")}</nav>
<button class="btn book" data-intent="Call"><svg aria-hidden="true" class="icon"><use href="#cal"/></svg>Book a call</button>
<button class="hamburger" aria-expanded="false" aria-controls="navigation" aria-label="Menu"><span></span><span></span></button>
</div></header>`;
const filters = ["All", "Beauty & grooming", "Health", "Dining", "Home"];
const categories = { barber: 1, nails: 1, spa: 1, dog: 1, clinic: 2, restaurant: 3, homecare: 4 };
const library = `<section class="wrap block work" id="work">
<div class="kicker">Interactive demos</div>
<h1>Try a business website.</h1>
<p class="lead">Browse a menu, compare services or try a booking. These are fictional businesses with sample prices, reviews and appointments.</p>
<div class="filters" aria-label="Show demos by category">${filters.map((title, i) => `<button aria-pressed="${i === 0}" data-filter="${i}">${title}</button>`).join("")}</div>
<div class="grid">${sites.map((s) => `<a href="${s.id}.html" class="tile" data-category="${categories[s.id]}"><div class="mini ${s.id} example" aria-hidden="true" inert>${hero(s, true)}</div><div class="caption"><h3>${s.category}</h3><span>View demo</span></div><p>${s.feature}</p></a>`).join("")}</div>
</section>`;
const explain = `<section class="wrap block divide why"><div><div class="kicker">Our approach</div><h2>Built around your business.</h2></div>
<div><p>We start with proven parts like booking forms and menus. That keeps the build affordable and gives us time to get your wording, photos and pricing right. After launch, you can take over or leave the upkeep to us.</p><a class="btn outline" href="pricing.html">Compare builds and monthly care</a></div></section>`;
const callout = `<section class="wrap final-call"><div><h2>See your site before you commit.</h2>
<p>Tell us a little about your business. We’ll make a free homepage preview.</p></div>
<button class="btn" data-intent="Preview">Get a free preview</button></section>`;
const beta = part("beta").replace("<!-- clute -->", part("mascot"));
const pages = {
  index:
    part("hero").replace("<!-- clute -->", part("mascot")) +
    part("marks") +
    part("process") +
    part("impact") +
    part("pricing") +
    part("about") +
    beta +
    part("faq"),
  demos: library,
  services: part("services").replace("<!-- reel -->", showcase(sites)) + part("impact") + explain,
  process: part("process") + explain + part("faq"),
  pricing: part("pricing") + part("faq"),
  about: part("about") + beta + part("marks"),
  faq: part("faq") + beta,
  policies: '<div class="wrap legal">' + part("policies") + "</div>",
};
for (const [id, content] of Object.entries(pages)) {
  const home = id === "index";
  const title = home
    ? "Clute Devs — Web design for small businesses in Southern California"
    : (nav[id] || "Privacy and terms") + " · Clute Devs";
  save(
    id,
    `<!doctype html><html lang="en"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title}</title>
 <meta name="description" content="${title}. Work directly with Val and Roice on an affordable website for your business. See a free homepage preview and compare one-time builds and monthly care.">
 <meta name="theme-color" content="#edf6ff"><link rel="icon" href="assets/wave.svg">
 <link rel="preload" href="assets/dm.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="style.css"><link rel="stylesheet" href="forms.css">${content.includes('class="mini ') ? '<link rel="preload" href="assets/condensed.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="assets/serif.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="examples.css">' : ""}
 <script defer src="assets/lenis.min.js"></script>
 ${content.includes('class="mascot"') ? '<script type="module" src="wave.js"></script>' : ""}
 </head><body class="${home ? "home" : "inside"}" id="top" data-page="${id}">
 <a href="#main" class="skip">Skip to content</a>${part("symbols")}${header(id)}
 <main id="main">${home || id === "demos" || id === "policies" ? content : content.replace("<h2>", "<h1>").replace("</h2>", "</h1>")}${id === "policies" ? "" : callout}</main>
 ${part("footer")}${part("contact")}
 <script>${fs.readFileSync(new URL("./dist/app.js", import.meta.url), "utf8")}</script></body></html>`,
  );
}
for (const s of sites)
  for (const page of sections) save(demoUrl(s, page).slice(0, -5), sitePage(s, sites, page));
