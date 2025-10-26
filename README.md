````markdown
# Test Booking (only for testing)

This repository contains a small static booking website demo that integrates with SimplyBook.me as the booking backend.

What I added
- index.html: Landing page with scroll animations and motion effects.
- booking.html: Booking page with an iframe/widget placeholder for SimplyBook.me.
- assets/css/style.css: Simple modern styles.
- assets/js/main.js: AOS + GSAP initialization and small interactions.

How to use / configure
1. Replace the placeholder subdomain in booking.html:
   - In the iframe `src` attribute replace `https://yourcompany.simplybook.me/v2/booking` with your actual SimplyBook booking URL (for example `https://acme.simplybook.me/v2/booking`).
   - If you prefer the JS widget, uncomment the widget block and set the `url` to your subdomain and follow SimplyBook documentation for advanced options.

2. Deploy the site:
   - You can serve these files from any static host. GitHub Pages works well — push to the `main` branch and enable Pages.

Notes
- The booking flow itself is handled entirely by SimplyBook.me. This repo demonstrates front-end integration and UX polish.
- To prefill customer data or connect via API, consult SimplyBook API docs and configure server-side secrets as needed.

````