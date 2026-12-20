// Build the static agency and demo pages from their shared parts.
import fs from "node:fs";
import { schedule } from "./src/schedule.mjs";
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
<a class="brand" href="./"><img width="39" height="29" src="assets/wave.svg" alt="">Sova</a>
<nav id="navigation" aria-label="Main">${Object.entries(nav)
  .map(([id, title]) => `<a href="${id}.html" ${page === id ? 'aria-current="page"' : ""}>${title}</a>`)
  .join("")}</nav>
<button class="btn book" data-intent="Call"><svg aria-hidden="true" class="icon"><use href="#cal"/></svg>Book a call</button>
<button class="hamburger" aria-expanded="false" aria-controls="navigation" aria-label="Menu"><span></span><span></span></button>
</div></header>`;
const library = `<section class="wrap block work" id="work">
<div class="kicker">Interactive demos</div>
<h1>Try a website.</h1>
<p class="lead">Pick a business to try its booking flow. These are fictional examples. No appointments are booked.</p>
<div class="grid">${sites
  .filter((s) => s.id !== "homecare")
  .map(
    (s) =>
      `<a href="${s.id}.html" class="tile" data-example="${s.category}"><div class="mini ${s.id} example" aria-hidden="true" inert>${hero(s, true)}</div><div class="caption"><h3>${s.category}</h3><span>View demo</span></div><p>${s.feature}</p></a>`,
  )
  .join("")}</div>

</section>`;
const callout = `<section class="wrap final-call"><div><h2>What would you like your site to do?</h2>
<p>Tell us what you have in mind. We’ll show you how it could look on your homepage.</p></div>
<button class="btn" data-intent="Preview">Get a free preview</button></section>`;
const peek = fs.readFileSync(new URL("./dist/assets/bloopa.svg", import.meta.url), "utf8")
  .replace("<svg ", '<svg class="peek" width="88" height="70" aria-hidden="true" ')
  .replace('<g fill="#302d35">','<g class="peek-eyes" fill="#302d35">');
const beta = part("beta").replace("<!-- bloopa -->", part("mascot"));
const [findings, calculator] = part("impact").split('<div class="calculator">');
const homeFaq = part("faq").replace(/<details>[\s\S]*?<\/details>/g, block =>
  /free preview|first call|How long/.test(block) ? block : "").replace(/<\/div>\s*<\/section>\s*$/, '<a class="service-link" href="faq.html">More questions</a></div></section>');
const pages = {
  index: part("hero").replace("<!-- bloopa -->",part("mascot")) + part("process")
    + findings + '<a class="service-link" href="services.html#impact">Try the booking calculator</a></section>'
    + part("overview") + beta + homeFaq,
  demos: library,
  services: part("services").replace("<!-- reel -->", showcase(sites)) + '<section class="wrap block impact" id="impact"><div class="kicker">Booking calculator</div><div class="calculator">' + calculator,
  process:
    schedule() + part("handoff"),
  pricing: part("pricing"),
  about: part("about").replace("<!-- schools -->",part("marks")),
  faq: part("faq").replace(/<details>[\s\S]*?<\/details>/g, block =>
    /free preview|first call|How long/.test(block) ? "" : block),
  policies: '<div class="wrap legal">' + part("policies") + "</div>",
};
for (const [id, content] of Object.entries(pages)) {
  const home = id === "index";
  const title = home
    ? "Sova — Web design and development in Southern California"
    : (nav[id] || "Privacy and terms") + " · Sova";
  save(
    id,
    `<!doctype html><html lang="en"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title}</title>
 <meta name="description" content="${title}. Discuss your site with our team. See a free homepage preview, a written quote and a plan for ongoing care.">
 <meta name="theme-color" content="#edf6ff"><link rel="icon" href="assets/bloopa-tab.svg" type="image/svg+xml" sizes="any">
 <link rel="preload" href="assets/dm.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="style.css"><link rel="stylesheet" href="forms.css">${content.includes('class="mini ') ? '<link rel="preload" href="assets/condensed.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="assets/serif.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="examples.css"><link rel="stylesheet" href="identities.css">' : ""}
 <script defer src="assets/lenis.min.js"></script>
 ${content.includes('class="mascot"') ? '<script type="module" src="wave.js"></script>' : ""}
 </head><body class="${home ? "home" : "inside"}" id="top" data-page="${id}">
 <a href="#main" class="skip">Skip to content</a>${part("symbols")}${header(id)}
 <main id="main">${home || id === "demos" || id === "policies" ? content : content.replace("<h2>", "<h1>").replace("</h2>", "</h1>")}${id === "policies" ? "" : callout}</main>
 ${part("footer")}${part("contact")}
 ${home ? "" : peek}

 <script>${fs.readFileSync(new URL("./dist/app.js", import.meta.url), "utf8")}</script></body></html>`,
  );
}
for (const s of sites)
  for (const page of sections) save(demoUrl(s, page).slice(0, -5), sitePage(s, sites, page));
import { tiers } from "./src/tiers.mjs";
tiers(sites.find(s=>s.id==="homecare"),save);

// Keep previously shared Sunnyday links working as the demos move to single scrolling pages.
const formerSections = ["menu", "contact", "plan", "menu", "menu", "routes", "routes", "about", "questions"];
for (const [name, count] of Object.entries({ starter: 2, growth: 5, pro: 9 })) {
  formerSections.slice(0, count).forEach((section, i) => {
    const url = `sunny-${name}.html#${section}`;
    save(`sunny-${name}-${i+1}`, `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${url}">
<title>Sunnyday · Sova</title></head><body><a href="${url}">Continue to Sunnyday</a></body></html>`);
  });
}
