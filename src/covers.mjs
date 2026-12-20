// Each cover uses the business's own photography and appointment details.
const covers = {
  spa: {
    place: "Old Town Temecula, CA",
    title: "A little time<br>for <em>your skin.</em>",
    body: "Make an appointment with Mira for a private facial, from a 35-minute reset on your lunch break to a full hour with a mask and massage.",
    facts: [
      ["1:1", "Private visits"],
      ["35 min", "Express facial"],
      ["$35", "Consultation"],
    ],
    phone: "(951) 555-0141",
    action: "Book a consultation",
  },
  barber: {
    place: "Old Town Temecula, CA",
    title: "Your cut.<br><em>Your barber.</em>",
    body: "Book a cut with Alex, Sam or Jordan. Bring a photo, talk through the length and leave with a style you can get right at home.",
    facts: [
      ["$38", "Classic cut"],
      ["3", "Barbers"],
      ["8 am", "Saturday start"],
    ],
    phone: "(951) 555-0127",
  },
  nails: {
    place: "Downtown Murrieta, CA",
    title: "From a clean buff<br>to <em>tiny works of art.</em>",
    body: "Book a natural manicure, sheer gel or a design drawn by hand. Bring a photo to Blush and we’ll try the colors together in daylight.",
    facts: [
      ["$32", "Natural manicure"],
      ["10", "Custom nails"],
      ["Sun", "Appointments"],
    ],
    phone: "(951) 555-0172",
  },
  dog: {
    place: "Redhawk · Temecula, CA",
    title: "One dog at<br><em>a time.</em>",
    body: "A first bath, a tidy trim or a full haircut. Tell us your pup’s size and coat and we’ll show you the price and time before you book.",
    facts: [
      ["1:1", "Grooming"],
      ["$35", "First puppy visit"],
      ["15 min", "Nail trim"],
    ],
    photo: 2,
    phone: "(951) 555-0168",
  },
  clinic: {
    place: "Primary care · Murrieta, CA",
    title: "A family doctor<br><em>close to home.</em>",
    body: "Make an appointment for a school physical, a checkup or a follow-up. Compare office and video visits, see self-pay estimates and find a time.",
    facts: [
      ["8 am", "Weekday opening"],
      ["Sat", "Morning visits"],
      ["$80", "Video self-pay"],
    ],
    phone: "(951) 555-0186",
  },
  restaurant: {
    place: "Temecula Valley, CA",
    title: "Dinner by<br><em>the wood fire.</em>",
    body: "Come for oak-grilled steak, rosemary focaccia and a glass of local red. Take a seat by the hearth or watch the sun set from the terrace.",
    facts: [
      ["2", "Dining areas"],
      ["1–6", "Guests online"],
      ["4 pm", "Weekend opening"],
    ],
    phone: "(951) 555-0131",
  },
  homecare: {
    place: "Temecula & Murrieta, CA",
    title: "A clean home.<br><em>A free weekend.</em>",
    body: "Choose the rooms you need cleaned and how often you’d like us to come. Get an estimate before you pick a date. We bring the supplies.",
    facts: [
      ["$110", "Standard from"],
      ["15%", "Weekly savings"],
      ["Sat", "Visits available"],
    ],
    photo: 2,
    phone: "(951) 555-0150",
  },
};
const calendar =
  '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/></svg>';
const handset =
  '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 4Q4 2 8 3L10 8L8 10Q10 14 14 16L16 14L21 16Q22 20 20 21C10 22 2 14 3 4Z"/></svg>';
export function phone(s) {
  return `<button class="phone" data-phone aria-label="Sample phone number and hours">${handset}${covers[s.id].phone}</button>`;
}
export function floatingBooking(s) {
  return `<button class="reserve" data-book>${calendar}${s.id === "spa" ? "Book consultation" : s.cta}</button>`;
}
export function phoneDialog(s, hours) {
  return `<dialog id="call-demo" aria-labelledby="line-label">
 <button class="dismiss" aria-label="Close contact details" data-close>×</button>
 <div class="eyeline">Demo · ${s.name}</div>
 <h2 id="line-label">${covers[s.id].phone}</h2>
 <p>This example number doesn’t place calls. Try a sample ${s.id === "restaurant" ? "reservation" : s.id === "homecare" ? "estimate" : "appointment"} instead.</p>
 <div class="location"><div><h3>Hours · Pacific time</h3><dl>${hours}</dl></div></div>
 <button class="d-btn" data-book>${s.cta}</button></dialog>`;
}
export function cover(s, mini, nav) {
  const { place, title, body, facts, photo = 0, phone: number, action = s.cta } = covers[s.id];
  const [src, alt] = s.gallery[photo];
  const tag = mini ? "div" : "h1";
  const secondary = s.id === "spa" ? `Call ${number}` : s.link;
  return `<div class="cover">
   <img class="scene-photo" src="assets/${src}.webp" alt="${mini ? "" : alt}" ${mini ? 'loading="lazy"' : 'fetchpriority="high"'}>
   ${mini ? nav : ""}
   <div class="cover-core">
     <div class="place">${place}</div>
     <${tag} class="cover-title">${title}</${tag}>
     <div class="cover-body">${body}</div>
     <div class="cover-actions">${
       mini
         ? `<span>${action}</span><span>${secondary}</span>`
         : `<button data-book>${action}</button>${s.id === "spa" ? `<button data-phone>${secondary}</button>` : `<a href="#menu">${secondary}</a>`}`
     }
     </div>
     <div class="cover-facts">${facts.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("")}</div>
   </div>
   ${mini ? "" : '<a class="continue" href="#menu">Scroll</a>'}
 </div>`;
}
