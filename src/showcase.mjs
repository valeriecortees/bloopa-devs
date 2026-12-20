import { hero } from "./template.mjs";

const scenes = [
  ["spa", "Guide first-time visitors", "Help people compare treatments and find their first appointment."],
  [
    "homecare",
    "Make quotes simple",
    "Show a price as customers change their home size and cleaning schedule.",
  ],
  ["restaurant", "Fill the right table", "Let guests check the menu, pick a party size and choose a table."],
  ["dog", "Personalize the price", "Match grooming time and cost to a dog’s size and coat."],
  ["barber", "Put bookings in reach", "Let customers choose a cut, barber and time from their phones."],
  [
    "nails",
    "Turn inspiration into bookings",
    "Show a lookbook and help visitors choose the right appointment length.",
  ],
  [
    "clinic",
    "Answer questions up front",
    "Explain visit types and self-pay options before patients choose a time.",
  ],
];
export function showcase(sites) {
  const slides = scenes.map(([id, title, description]) => ({
    site: sites.find((s) => s.id === id),
    title,
    description,
  }));
  return `<div class="showcase" role="region" aria-roledescription="carousel" aria-label="Sample websites">
 <div class="browser-frame"><div class="browser-top"><i></i>Sample websites</div>
 <div class="reel-window">
 <div class="reel-track">${slides.map(({ site }, i) => `<a class="reel-slide" aria-label="Explore the ${site.name} sample website" href="${site.id}.html" ${i ? "inert" : ""}><div class="mini ${site.id} example" inert aria-hidden="true">${hero(site, true)}</div></a>`).join("")}</div>
 </div></div>
 <div class="reel-tools"><div class="reel-select">${slides.map(({ site }, i) => `<button aria-label="Show ${site.name}" aria-pressed="${i === 0}" data-slide="${i}"></button>`).join("")}</div>
 <button class="transport" aria-label="Previous website" data-dir="-1"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
 <button class="transport playback" aria-label="Pause slideshow"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg></button>
 <button class="transport" aria-label="Next website" data-dir="1"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
 </div>
 <div class="reel-caption" aria-live="off">${slides.map(({ title, description }, i) => `<div ${i ? "hidden" : ""}><h3>${title}</h3><p>${description}</p></div>`).join("")}</div>
 <a href="demos.html" class="service-link">Explore all sample sites</a></div>`;
}
