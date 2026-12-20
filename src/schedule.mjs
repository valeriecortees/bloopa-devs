const examples = [
  [
    "Starter",
    "3 pages",
    "1–2 weeks",
    [
      "Home, services and contact",
      "Connect the inquiry form and tap-to-call link",
      "Check your contact details",
    ],
  ],
  [
    "Growth",
    "6 pages",
    "2–4 weeks",
    [
      "Service pages, local search and a gallery",
      "Connect your booking calendar or quote form",
      "Review a test booking",
    ],
  ],
  [
    "Pro",
    "10+ pages",
    "4–6 weeks",
    [
      "Location pages, customer stories and a blog",
      "Set up analytics and check consent controls",
      "Confirm each service area",
    ],
  ],
];
export function schedule() {
  return `<section id="schedule" class="wrap block schedule">
  <div class="schedule-head">
  <div><div class="kicker">Sample timelines</div><h2>When we’ll need you.</h2></div>
  <div role="group" aria-label="Choose a sample timeline" class="schedule-picks">${examples.map(([plan], i) => `<button aria-pressed="${i === 1}" data-plan="${i}">${plan}</button>`).join("")}</div>
  </div>
  <div aria-live="polite" aria-atomic="true">${examples
    .map(
      ([plan, scope, time, [pages, tools, confirm]], i) => `
  <div class="schedule-plan" ${i === 1 ? "" : "hidden"}>
   <p><strong>${plan} · ${scope}</strong> · About ${time} from receiving your materials to launch.</p>
   <table>
     <thead><tr><th scope="col">Stage</th><th scope="col">What we handle</th><th scope="col">What we’ll ask you to do</th></tr></thead>
     <tbody>${[
       [
         "Before you sign",
         "Your free homepage preview, written scope and payment schedule",
         "Confirm your goals, timing and budget",
       ],
       ["First draft", pages, "Share your logo, photos and any wording we should keep"],
       ["Private review", tools, "Try the site on your phone and send us your edits"],
       [
         "Final checks",
         "Test layouts, links and forms, then arrange the launch",
         confirm + " and approve the site",
       ],
       [
         "After launch",
         "Manage hosting, backups and routine updates",
         "Send Val or Roice any changes as they come up",
       ],
     ]
       .map(
         ([stage, us, you]) =>
           `<tr><th scope="row">${stage}</th><td data-label="We handle">${us}</td><td data-label="Your part">${you}</td></tr>`,
       )
       .join("")}</tbody>
   </table>
  </div>`,
    )
    .join("")}</div>
  <p>These dates are estimates. We’ll agree on a schedule with you and flag any changes as we go.</p>
  <a href="pricing.html" class="service-link">See prices and monthly care</a>
 </section>`;
}
