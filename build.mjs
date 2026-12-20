// Build the static agency and demo pages from their shared parts.
import fs from "node:fs";
import { sites } from "./src/businesses.mjs";
import { hero, sitePage } from "./src/template.mjs";
const part = (name) => fs.readFileSync(new URL("./src/" + name + ".html", import.meta.url), "utf8");
const save = (name, data) =>
  fs.writeFileSync(
    new URL("./dist/" + name + ".html", import.meta.url),
    data.replace(/[ \t]+$/gm, "").trim() + "\n",
  );
const nav = {
  demos: "Demos",
  services: "Services",
  process: "How it works",
  pricing: "Pricing",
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
const library = (full = false) => `<section class="wrap block work" id="work">
<div class="kicker">Interactive demos</div>
<${full ? "h1" : "h2"}>${full ? "Explore the demos." : "See what fits your business."}</${full ? "h1" : "h2"}>
<p class="lead">Pick a business and try booking, browsing a menu, or getting a quote. All six sites are fictional.</p>
${full ? `<div class="filters" aria-label="Show demos by category">${["All", "Beauty & grooming", "Health", "Dining", "Home"].map((title, i) => `<button aria-pressed="${i === 0}" data-filter="${i}">${title}</button>`).join("")}</div>` : ""}
<div class="grid">${sites.map((s, i) => `<a href="${s.id}.html" class="tile" data-category="${[1, 1, 1, 2, 3, 4][i]}"><div class="mini ${s.id} example" aria-hidden="true" inert>${hero(s, true)}</div><div class="caption"><h3>${s.category}</h3><span>View demo</span></div>${full ? `<p>${s.feature}</p>` : ""}</a>`).join("")}</div>
</section>`;
const explain = `<section class="wrap block divide why"><div><div class="kicker">Our approach</div><h2>Custom where it counts.</h2></div>
<div><p>Our developers reuse the parts that work across businesses, like booking forms and menus. That keeps costs down and leaves us more time for your photos, your voice, and the details that help a visitor choose you.</p><a class="btn outline" href="pricing.html">Compare prices</a></div></section>`;
const callout = `<section class="wrap final-call"><div><h2>See your site before you commit.</h2>
<p>Tell us a little about your business. We’ll make a free homepage preview.</p></div>
<button class="btn" data-intent="Preview">Get a free preview</button></section>`;
const beta = `<section class="wrap beta" id="beta">
<div class="beta-wave">${part("mascot")}</div>
<div class="beta-copy"><div class="kicker">Clute beta · In development</div>
<h2>Meet Clute, your own website assistant.</h2>
<p>We’re building Clute to work with your site and the tools you use. Ask in chat to change your hours or menu. Clute will draft the update for our team to approve.</p>
<p><b>Start a project now and be first to try the beta for free.</b></p>
<button data-intent="the Clute beta">Ask about early access <svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6"/></svg></button></div>
</section>`;
const pages = {
  index:
    part("hero").replace("<!-- clute -->", part("mascot")) +
    part("marks") +
    library() +
    part("impact") +
    part("process") +
    explain +
    part("pricing") +
    part("about") +
    beta +
    part("faq"),
  demos: library(true),
  services: part("services") + part("impact") + explain + library(),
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
 <meta name="description" content="${title}. Work directly with Val and Roice on an affordable website for your business. Try interactive demos, compare estimates, and request a free preview.">
 <meta name="theme-color" content="#edf6ff"><link rel="icon" href="assets/wave.svg">
 <link rel="preload" href="assets/dm.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="style.css"><link rel="stylesheet" href="forms.css">${content.includes('id="work"') ? '<link rel="preload" href="assets/condensed.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="assets/serif.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="examples.css">' : ""}
 <script defer src="assets/lenis.min.js"></script>
 ${content.includes('class="mascot"') ? '<script type="module" src="wave.js"></script>' : ""}
 </head><body class="${home ? "home" : "inside"}" id="top" data-page="${id}">
 <a href="#main" class="skip">Skip to content</a>${part("symbols")}${header(id)}
 <main id="main">${home || id === "demos" || id === "policies" ? content : content.replace("<h2>", "<h1>").replace("</h2>", "</h1>")}${id === "policies" ? "" : callout}</main>
 ${part("footer")}${part("contact")}
 <script>${fs.readFileSync(new URL("./dist/app.js", import.meta.url), "utf8")}</script></body></html>`,
  );
}
for (const s of sites) save(s.id, sitePage(s, sites));
