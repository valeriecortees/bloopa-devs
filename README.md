# Bloopa Devs

A web development agency website with a seven-industry demo library. The public site is at [bloopa-devs.valcortees.chatgpt.site](https://bloopa-devs.valcortees.chatgpt.site). Serve the contents of `dist/` at your domain root. All HTML pages are prebuilt. No framework, package installation, or app account is required.

## Updating the website

1. Edit the shared content in `src/*.html`, especially `src/pricing.html` for the three estimates and care plan. Agency navigation, section ordering, and titles are in `build.mjs`.
2. Edit demo data in `src/businesses.mjs` and `src/spa.mjs`. Each business has home, about, services, journal and contact pages. The service recommendations, visitor information and journal entries are in `src/editorial.mjs`. The service finder uses zero-based service indices (seating areas for the restaurant). Keep them aligned with booking options. Change shared demo markup in `src/template.mjs`. Thumbnails and full heroes share `src/covers.mjs` and `src/identities.mjs`. The latter includes Solenne’s treatment finder, The Fade’s barber profiles, Blush’s wordmark and The Good Pup’s grooming features. Demo phone numbers are fictional examples and open sample contact dialogs. Update the schedule examples in `src/schedule.mjs` when changing pricing or timelines.
3. Run `node build.mjs` with Node 20 or newer. This updates the generated pages in `dist/`. CSS, JavaScript, and local assets are maintained directly in `dist/`. The generator embeds `dist/app.js` in agency pages so the navigation and forms work before smooth scrolling loads. Run the build after changing this script. The shared demo hero styles are in `dist/examples.css` and `dist/identities.css`. Scheduling and pricing rules are in `dist/demo.js`.
4. Preview locally with `python3 -m http.server 3000 --directory dist` at http://localhost:3000. Check the mobile menu and request flow after updates. Publish the entire `dist/` directory including its generated HTML.

## Operations

- Visitors review their inquiry and choose to send it via their email app or Gmail. Val and Roice confirm calls by email. There is no automated calendar, email backend, CRM, or tracking script. Update the contact addresses in the source HTML and `dist/app.js` together.
- In the hero and the beta section, Bloopa responds to hover, press, drag and keyboard input. Additional decorative waves briefly peek in from the edge of selected pages. The client assistant described in the blue beta section is in development. The dashboard is an interactive illustration with three prewritten examples. It has no access to inboxes or client sites.
- Demo businesses, review quotes, availability, locations, estimates, and sample guest details are illustrative. No real reservations, payments, contacts, or medical information are collected by the demos. Links to Google Maps show neighborhoods or service areas. Demo schedules use Pacific time and the next 14 open dates. Replace sample material with approved business content and connect a live scheduler before using a demo for a client.
- The prices, time windows and project allocations in `src/pricing.html` are illustrative estimates. The ongoing site care plan is quoted separately. Its button opens an email inquiry. This site does not process subscriptions or charge cards. Update the comparison rows and totals alongside the plans when amounts change. Keep the beta terms and policies up to date as operations change.

## Bloopa and the project timeline

- The interactive wave uses the spring model in `dist/wave.js` and the curved surface renderer in `dist/jelly.js`. A matching SVG hit area follows the spline. The offscreen mascot suspends animation. Reduced motion keeps the static pose. The header uses `dist/assets/wave.svg` and the favicon uses `dist/assets/bloopa-tab.svg`.
- With Node 22.7 or newer run `node src/check-wave.mjs` to test the spring response, bounds, and eye positions. The public site itself runs without a build service or rendering library.
- The project timeline runs once on entering the viewport. Select any step, scrub the slider, or press Replay. It illustrates the process and is independent of actual project status.

## Services showcase

`src/showcase.mjs` controls which examples appear on Services. Visitors can swipe or use the keyboard to change examples. Manual selection pauses autoplay, and reduced motion starts paused. The Demos page has a six-tile grid with the home services calculator linked separately below. All seven sites are available in the Services carousel and demo switcher.

## Conversion research

The booking calculator compares two hypothetical booking rates for the same traffic and booking value. It reports gross revenue change before costs. Inputs stay in the browser. The cited studies do not determine the calculator inputs.

- [BrightLocal 2026](https://www.brightlocal.com/research/local-consumer-review-survey/) surveyed 1,002 US adults about local reviews and the actions they take afterward.
- [Unbounce 2024](https://unbounce.com/conversion-benchmark-report/professional-services-conversion-rate/) reports the mobile share of commercial and professional services landing page visits.
- [Vodafone’s landing page test](https://web.dev/case-studies/vodafone) found higher sales with a 31% improvement in Largest Contentful Paint. This is an external case study.

## Design research

These public pages informed interaction patterns. Demo content and implementation are original.

- [Floyd’s Barbershop](https://www.floydsbarbershop.com/services/) and [Square Appointments](https://squareup.com/us/en/appointments) for service selection, descriptions and booking.
- [Paintbox](https://www.paint-box.com/pages/services) for offering removal separately from a manicure.
- [Barkbus](https://www.barkbus.com/) for pet size, coat and service considerations.
- [Carbon Health](https://www.carbonhealth.com/) and [One Medical](https://www.onemedical.com/services/) for visit categories, self-pay and coverage information.
- [Gramercy Tavern](https://www.gramercytavern.com/) for dining area, menu and party size selection.
- [Molly Maid](https://www.mollymaid.com/) for home service types and recurring estimates.

## Assets

The wave logo, interactive Oat Milk character, gradients and vector landscape were created for Bloopa Devs. The founder avatars are approved AI-edited versions of the supplied portraits. DM Sans, DM Serif Display, Barlow Condensed, Bodoni Moda and Caveat use the SIL Open Font License. Lenis 1.3.17 uses the MIT license. See `dist/assets/` for license texts.

The two Solenne portraits, The Fade sign and three barber portraits, the Blush manicure and The Good Pup cover photo were generated for these fictional examples. The sample spa mailing list is a local simulation with a preset address.

Other demo photos from Unsplash under the [Unsplash License](https://unsplash.com/license).

- [barber.webp](https://images.unsplash.com/photo-1585747860715-2ba37e788b70)
- [barber2.webp](https://images.unsplash.com/photo-1503951914875-452162b0f3f1)
- [barber3.webp](https://images.unsplash.com/photo-1621605815971-fbc98d665033)
- [barber4.webp](https://images.unsplash.com/photo-1567894340315-735d7c361db0)
- [clean.webp](https://images.unsplash.com/photo-1581578731548-c64695cc6952)
- [clinic.webp](https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d)
- [dog.webp](https://images.unsplash.com/photo-1587300003388-59208cc962cb)
- [dog2.webp](https://images.unsplash.com/photo-1583337130417-3346a1be7dee)
- [drink.webp](https://images.unsplash.com/photo-1551024709-8f23befc6f87)
- [groom.webp](https://images.unsplash.com/photo-1516734212186-a967f81ad0d7)
- [health.webp](https://images.unsplash.com/photo-1666214280557-f1b5022eb634)
- [kitchen.webp](https://images.unsplash.com/photo-1556912172-45b7abe8b7e1)
- [maid.webp](https://images.unsplash.com/photo-1585421514284-efb74c2b69ba)
- [nails.webp](https://images.unsplash.com/photo-1604654894610-df63bc536371)
- [nails2.webp](https://images.unsplash.com/photo-1607779097040-26e80aa78e66)
- [nails3.webp](https://images.unsplash.com/photo-1604902396830-aca29e19b067)
- [nails4.webp](https://images.unsplash.com/photo-1610992015732-2449b76344bc)
- [pasta.webp](https://images.unsplash.com/photo-1473093295043-cdd812d0e601)
- [plate.webp](https://images.unsplash.com/photo-1544025162-d76694265947)
- [poodle.webp](https://images.unsplash.com/photo-1591160690555-5debfba289f0)
- [restaurant.webp](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4)
- [room.webp](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0)
- [staff.webp](https://images.unsplash.com/photo-1559839734-2b71ea197ec2)
- [team.webp](https://images.unsplash.com/photo-1622253692010-333f2da6031d)

Day spa photography from Pexels under the [Pexels License](https://www.pexels.com/license/).

- [spa3985333.webp](https://images.pexels.com/photos/3985333/pexels-photo-3985333.jpeg)
- [spa3757942.webp](https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg)
- [spa3738349.webp](https://images.pexels.com/photos/3738349/pexels-photo-3738349.jpeg)
- [spa3985329.webp](https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg)
