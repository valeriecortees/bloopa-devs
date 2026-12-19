# Clute Devs

Static, responsive site with local fonts, image assets and JavaScript. Serve the contents of `dist/` as the site root. No build or external app account is required. For local development, run `python3 -m http.server 3000 --directory dist` and open http://localhost:3000.

- The homepage and estimates are in `dist/index.html`. Edit the three package prices and optional care estimate there. The policy page also describes the beta offer.
- Booking and preview requests use a client-side review screen. The visitor sends the completed email from their mail app or Gmail. No database, email backend or live calendar is connected. A requested call time needs manual confirmation. Keep recipient addresses in sync in index.html, policies.html and app.js.
- The mascot opens a menu of common requests. The client assistant is described as in development. It has no access to client sites or inboxes.
- The three demo pages are examples for fictional businesses. Their appointment flows never transmit data.
- The site does not include analytics or tracking scripts. Review the hosting provider’s privacy settings and confirm prices, policies and contact details before a public launch.

## Assets

DM Sans and Caveat are distributed under the SIL Open Font License. Lenis 1.3.17 uses the MIT license. License files are in `dist/assets/`. The gold plush mascot and sunrise background were generated for Clute Devs. The cloud logo is an original SVG.

Demo photos from Unsplash under the [Unsplash License](https://unsplash.com/license):

- [Barbershop](https://images.unsplash.com/photo-1585747860715-2ba37e788b70) and [barber](https://images.unsplash.com/photo-1503951914875-452162b0f3f1)
- [Nail art](https://images.unsplash.com/photo-1604654894610-df63bc536371) and [manicure](https://images.unsplash.com/photo-1607779097040-26e80aa78e66)
- [Dog outdoors](https://images.unsplash.com/photo-1587300003388-59208cc962cb) and [bulldog](https://images.unsplash.com/photo-1583337130417-3346a1be7dee)
