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
<a class="brand" href="./"><img width="39" height="29" src="assets/wave.svg" alt="">Bloopa Devs</a>
<nav id="navigation" aria-label="Main">${Object.entries(nav)
  .map(([id, title]) => `<a href="${id}.html" ${page === id ? 'aria-current="page"' : ""}>${title}</a>`)
  .join("")}</nav>
<button class="btn book" data-intent="Call"><svg aria-hidden="true" class="icon"><use href="#cal"/></svg>Book a call</button>
<button class="hamburger" aria-expanded="false" aria-controls="navigation" aria-label="Menu"><span></span><span></span></button>
</div></header>`;
const library = `<section class="wrap block work" id="work">
<div class="kicker">Interactive demos</div>
<h1>Take a look around.</h1>
<p class="lead">Choose a site to explore its pages and try a booking. The businesses, prices and reviews are examples.</p>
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
const beta = part("beta").replace("<!-- bloopa -->", part("mascot"));
const pages = {
  index:
    part("hero").replace("<!-- bloopa -->", part("mascot")) +
    '<section class="wrap block"><h2>Explore our work</h2><p>Try booking a haircut, planning a spa visit or reserving a table in one of our sample sites.</p><a class="btn" href="demos.html">Browse demos</a></section>' + beta,
  demos: library,
  services: part("services").replace("<!-- reel -->", showcase(sites)) + part("impact"),
  process:
    part("process").replace('href="process.html#schedule"', 'href="#schedule"') + schedule(),
  pricing: part("pricing"),
  about: part("about").replace("<!-- schools -->",part("marks")),
  faq: part("faq"),
  policies: '<div class="wrap legal">' + part("policies") + "</div>",
};
for (const [id, content] of Object.entries(pages)) {
  const home = id === "index";
  const title = home
    ? "Bloopa Devs — Web development in Southern California"
    : (nav[id] || "Privacy and terms") + " · Bloopa Devs";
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

 <script>${fs.readFileSync(new URL("./dist/app.js", import.meta.url), "utf8")}</script></body></html>`,
  );
}
for (const s of sites)
  for (const page of sections) save(demoUrl(s, page).slice(0, -5), sitePage(s, sites, page));
import { tiers } from "./src/tiers.mjs";
tiers(sites.find(s=>s.id==="homecare"),save);
