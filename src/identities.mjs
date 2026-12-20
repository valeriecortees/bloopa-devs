// The thumbnail uses inert elements with the same proportions as the full page.
const names = {
  spa: '<b aria-hidden="true">S</b><span>solenne<small>Skin House</small></span>',
  barber: "The Fade<small>Barbershop</small>",
  nails: "Blush Nail<small>Salon</small>",
  dog: '<svg aria-hidden="true" viewBox="0 0 100 76" fill="none" stroke="#442839" stroke-width="3.6" stroke-linejoin="round"><path fill="#fce8df" d="M29 24Q18 13 11 30T5 57Q9 68 27 56M71 24Q82 13 89 30T95 57Q91 68 73 56"/><path fill="white" d="M23 28Q29 12 50 14Q78 14 79 43Q88 70 53 73Q9 73 23 28Z"/><path fill="#e5719f" d="M50 12Q25 -9 31 17Q34 25 50 14Q70 27 70 13Q74 -5 50 12Z"/><path fill="#442839" d="M31 42a2 3 0 1 0 4 0a2 3 0 1 0 -4 0M65 42a2 3 0 1 0 4 0a2 3 0 1 0 -4 0M45 49Q50 47 55 49L51 54Z"/><path stroke-linecap="round" d="M50 53V57Q46 64 40 58M50 57Q56 64 60 58"/></svg>The Good Pup<small>Grooming Salon</small>',
};
const navs = {
  spa: [
    [
      "Our Treatments",
      [
        ["Facials", "spa-services.html#menu"],
        ["Consultations", "spa-services.html"],
        ["Meet Mira", "spa-about.html#team"],
      ],
    ],
    [
      "Your Concerns",
      [
        ["Find a facial", "spa.html#concerns"],
        ["Your first visit", "spa-visit.html"],
        ["Frequently asked questions", "spa.html#questions"],
      ],
    ],
    [
      "Packages",
      [
        ["Two quiet mornings", "spa-services.html#packages"],
        ["Three little resets", "spa-services.html#resets"],
      ],
    ],
    [
      "Location",
      [
        ["Hours & directions", "spa-visit.html#visit"],
        ["Contact us", "spa-visit.html"],
      ],
    ],
    [
      "About",
      [
        ["Our story", "spa-about.html"],
        ["Inside Solenne", "spa.html#gallery"],
        ["Guest reviews", "spa.html#reviews"],
      ],
    ],
    [
      "Offers & Events",
      [
        ["Current offers", "spa.html#offers"],
        ["Join the mailing list", "spa.html#updates"],
        ["The journal", "spa-journal.html"],
      ],
    ],
  ],
  barber: [
    ["Home", "barber.html"],
    ["Appointments", "book"],
    ["The team", "barber.html#barbers"],
    ["Contact", "barber-visit.html"],
  ],
  nails: [
    ["Home", "nails.html"],
    ["About Us", "nails-about.html"],
    [
      "Services",
      [
        ["All services", "nails-services.html"],
        ["Manicures", "nails-services.html#menu"],
        ["Pedicures", "nails-services.html#pedicure"],
      ],
    ],
    ["Gallery", "nails.html#gallery"],
    ["Contact Us", "nails-visit.html"],
  ],
  dog: [
    ["Home", "dog.html"],
    ["Our Pets", "dog.html#gallery"],
    [
      "Pet Grooming",
      [
        ["Services & prices", "dog.html#menu"],
        ["Find a groom", "dog-services.html"],
      ],
    ],
    ["Online Booking", "book"],
    [
      "About",
      [
        ["Our groomer", "dog-about.html"],
        ["First visit", "dog-visit.html"],
        ["Pet care tips", "dog-journal.html"],
      ],
    ],
    ["Contact", "dog-visit.html#visit"],
  ],
};
export const branded = (id) => Object.hasOwn(names, id);
const book = (mini, label, cls = "brand-book") =>
  mini ? `<span class="${cls}">${label}</span>` : `<button class="${cls}" data-book>${label}</button>`;
const link = (mini, label, href, cls = "") =>
  mini ? `<span class="${cls}">${label}</span>` : `<a class="${cls}" href="${href}">${label}</a>`;
const phone = (mini, number) =>
  mini ? `<span class="hotline">${number}</span>` : `<button class="hotline" data-phone>${number}</button>`;
function brandNav(id, mini) {
  const wrap = mini ? "div" : "nav";
  return `<${wrap} class="brand-links" ${mini ? "" : 'aria-label="Site navigation"'}>${navs[id]
    .map(([label, href]) => {
      if (href === "book") return book(mini, label, "nav-book");
      if (typeof href === "string") return link(mini, label, href);
      if (mini) return `<span class="has-more">${label}</span>`;
      return `<details><summary>${label}</summary><div>${href.map(([title, url]) => link(false, title, url)).join("")}</div></details>`;
    })
    .join("")}</${wrap}>`;
}
export function masthead(s, mini, number) {
  const { id } = s;
  const logo = link(mini, names[id], id + ".html", "brandtype");
  const nav = brandNav(id, mini);
  const toggle = mini
    ? ""
    : '<button class="brand-toggle" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>';
  const cta = book(mini, "Book Now");
  const home = id + ".html";
  const content = {
    spa: `${logo}${nav}${cta}${link(mini, "Visit", "spa-visit.html", "shortlink")}${toggle}`,
    barber: `${logo}${nav}${link(mini, '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-label="Photo gallery" role="img"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.7"/><circle cx="17.7" cy="6.4" r=".6"/></svg>', home + "#gallery", "gallery-link")}${toggle}`,
    nails: `${logo}${nav}${cta}${toggle}`,
    dog: `<div class="pup-strip"><div>${link(mini, "<b>★★★★★</b> <u>Sample reviews</u>", home + "#reviews", "dog-reviews")}<span>Serving the<strong>Temecula Valley</strong></span></div>${logo}<div>${book(mini, "Schedule Appointment")}<span>Call Us Today${phone(mini, number)}</span></div>${toggle}</div>${nav}`,
  };
  return `<div class="masthead">${content[id]}</div>`;
}
export function promo(mini) {
  return `<div class="offer-line">${link(mini, "Save $20 on a pair of signature facials. Explore packages", "spa-services.html#packages")}${mini ? "" : '<button aria-label="Dismiss offer" data-dismiss-offer>×</button>'}</div>`;
}
const slides = [
  [
    "signature",
    "A smiling brunette resting her chin in her hands",
    "The Signature Facial",
    "An hour at Solenne with a gentle cleanse, a face massage and a mask chosen for your skin.",
    "View Treatments",
    "spa-services.html#menu",
  ],
  [
    "refresh",
    "A smiling blonde woman with her hands on her cheeks",
    "A standing date",
    "Two mornings in Old Town, two signature facials. Book them together and save $20.",
    "Explore Packages",
    "spa-services.html#packages",
  ],
  [
    "spa3985333",
    "A mask being brushed onto a guest’s forehead",
    "The Little Reset",
    "A 35-minute facial for the gap between lunch and your next meeting.",
    "See Our Menu",
    "spa-services.html#menu",
  ],
  [
    "spa3757942",
    "A treatment bed in the afternoon sun",
    "Your first visit",
    "Bring your questions and a list of the products you use. Mira will set aside 25 minutes just for you.",
    "Plan Your Visit",
    "spa-visit.html",
  ],
];
function spaCover(mini) {
  const controls = mini ? "span" : "button";
  const row = (label, action, contents = "") =>
    `<${controls} ${mini ? "" : `aria-label="${label}"`} data-spa-slide="${action}">${contents}</${controls}>`;
  return `<div class="spa-motion" ${mini ? "" : 'role="region" aria-label="Facial highlights" aria-roledescription="carousel"'}>
 <div class="spa-slides">${(mini ? slides.slice(0, 1) : slides)
   .map(
     (
       [photo, alt, title, description, cta, url],
       i,
     ) => `<div class="spa-frame" ${i ? "inert" : ""}><img class="scene-photo" src="assets/${photo}.webp" alt="${mini ? "" : alt}" ${mini ? 'loading="lazy"' : i ? 'fetchpriority="low"' : 'fetchpriority="high"'}>
 <div class="spa-copy"><div class="spa-headline">${title}</div><div>${description}</div>${link(mini, cta, url, "brand-book")}</div></div>`,
   )
   .join("")}</div>
 <div class="spa-controls">${mini ? "" : '<button class="spa-play" aria-label="Pause slides"></button>'}${row("Previous slide", "prev", "‹")}${slides.map(([, , name], i) => row(name, i)).join("")}${row("Next slide", "next", "›")}</div></div>`;
}
function subscribe(mini) {
  return `<div class="updates"${mini ? "" : ' id="updates"'}><div>Join the Solenne mailing list for last-minute openings and seasonal offers.${link(mini, "See this month’s offer", "spa.html#offers")}</div>
 ${mini ? '<div class="signup"><span>Email</span><b>Subscribe</b></div>' : '<form class="signup"><input type="email" aria-label="Sample email address" value="guest@example.com" readonly><button>Subscribe</button><small hidden role="status">Demo only. No subscription was created.</small></form>'}</div>`;
}
export function signature(s, mini, number) {
  const { id } = s;
  const title = mini ? "div" : "h1";
  const photo = (file, alt) =>
    `<img class="scene-photo" src="assets/${file}.webp" alt="${mini ? "" : alt}" ${mini ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
  const hiddenTitle = mini ? "" : `<h1 class="visually-hidden">${s.name} · ${s.area}</h1>`;
  const wrap = (content) =>
    `<div class="custom-cover">${mini ? (id === "spa" ? promo(true) : "") + masthead(s, true, number) : ""}${content}</div>`;
  if (id === "spa") return wrap(hiddenTitle + spaCover(mini) + subscribe(mini));
  if (id === "barber")
    return wrap(
      `${hiddenTitle}<div class="sign-wall">${photo("the-fade", "The Fade Barbershop sign surrounded by hanging ferns")}${book(mini, "Book an appointment")}</div>`,
    );
  if (id === "nails")
    return wrap(
      `<div class="salon"><div class="salon-name"><${title} class="brandtype">${names.nails}</${title}><div>Nail Salon in Murrieta, CA</div>${book(mini, "Book Now")}</div>${photo("blush", "Glossy peach manicure with white chrysanthemums")}</div>`,
    );
  return wrap(
    `<div class="pup">${photo("goodpup", "A neatly brushed Yorkshire terrier wearing a red bow")}<div class="pup-copy"><${title}>The Good Pup Grooming</${title}><strong>Temecula, CA</strong><div class="pup-facts">Open Monday to Saturday <b>•</b> One dog at a time <b>•</b> Puppy visits from $35</div><div class="pup-buttons">${book(mini, "Schedule Appointment Online")}${phone(mini, number)}</div></div></div>`,
  );
}

export function spaFinder(s) {
  const choices = [
    [
      "My first facial",
      0,
      "Bring photos of the labels on your bathroom shelf. Mira can walk you through your routine before you choose a facial.",
    ],
    [
      "Dry or tight skin",
      1,
      "Tell us how your skin feels after washing. We’ll choose a gentle cleanser and a moisturizing mask together.",
    ],
    [
      "A short visit",
      2,
      "A cleanse, a mask and a finishing mist. We can fit the whole appointment into a lunch break.",
    ],
    [
      "Time to unwind",
      3,
      "Set aside an hour and a half for warm towels, a facial and a longer massage. You can ask for a quiet room.",
    ],
  ];
  return `<section id="concerns"><div class="concern-row in"><div><div class="eyeline">Find the right treatment for you</div><h2>What brings you in?</h2></div>
 <div class="concern-options">${choices.map(([label], i) => `<button data-focus="${i}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div></div>
 <div class="spa-rec in" aria-live="polite">${choices
   .map(([, index, copy], i) => {
     const [label, price, time] = s.items[index];
     const [file, alt] = s.gallery[[1, 0, 3, 2][i]];
     return `<div class="spa-rec-item" ${i ? "hidden" : ""}><img loading="lazy" alt="${alt}" src="assets/${file}.webp"><div><div class="eyeline">Our recommendation</div><h3>${label}</h3><p>${copy}</p><b>${time} min · $${price}</b><button class="d-btn" data-book="${index}">Book this visit</button></div></div>`;
   })
   .join(
     "",
   )}</div></section><div class="spa-offer" id="offers">Two signature facials for $230. <a href="spa-services.html#packages">View packages →</a></div>`;
}
export function chairs() {
  const team = [
    [
      "Alex",
      "Classic cuts and tapers",
      "Show me the side you usually part your hair on. I’ll shape the cut around it.",
      0,
    ],
    [
      "Jordan",
      "Long hair and texture",
      "I love a scissor cut. My favorite part is getting the weight off the ends without taking off all the length.",
      5,
    ],
    [
      "Sam",
      "Fades and shaves",
      "I’ll ask how high you want the fade and how often you’re back in the chair. Both make a difference.",
      1,
    ],
  ];
  return `<section class="barbers in section" id="barbers"><h2>Meet the team</h2><div>${team.map(([name, trade, about, service], i) => `<article><img src="assets/${name.toLowerCase()}.webp" alt="${name} at The Fade" loading="lazy"><h3>${name}</h3><b>${trade}</b><p>${about}</p><button class="under" data-barber="${i + 1}" data-book="${service}">Book with ${name}</button></article>`).join("")}</div></section>`;
}
export function shopIntro() {
  return `<div class="shop-intro"><svg aria-hidden="true" viewBox="0 0 1400 230"><defs><path id="wavy" d="M-200 55Q 50 235 330 110 T 900 118 T 1500 112 T 2010 112"/></defs><text><textPath href="#wavy">THE FADE BARBERSHOP • THE FADE BARBERSHOP • THE FADE BARBERSHOP</textPath></text></svg><div class="in"><img src="assets/barber.webp" loading="lazy" alt="Leather chairs along the mirrors at The Fade"><div><h2>Old Town Temecula, CA.</h2><p>Three chairs, just off Front Street. Walk in Tuesday through Saturday or book your usual barber ahead of time.</p><a href="#menu">Cuts and prices</a></div></div></div>`;
}
export function pupIntro() {
  return `<section class="in pup-intro"><h2>Before your pup’s first groom</h2><p>Tell us about your dog’s coat, how they feel about the dryer and any sensitive spots. We’ll talk through the trim at drop-off and call when it’s time to come back.</p></section>
 <section class="pup-reasons"><div class="in"><h2>Why choose us</h2><ul>${["One-on-one appointments", "Saturday hours", "Puppy introductions", "Nail trims in 15 minutes", "Pricing by size and coat", "Pick-up calls"].map((x) => `<li>${x}</li>`).join("")}</ul></div></section>`;
}
