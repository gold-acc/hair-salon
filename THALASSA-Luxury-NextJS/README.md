# THALASSA Luxury — Next.js

Bilingual luxury beauty studio and boutique frontend built with Next.js 14, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Routes

- `/` — Home
- `/services` — Service catalogue
- `/service/hair`, `/service/nails`, `/service/makeup` — Service details
- `/booking` — Appointment request
- `/shop` — Product catalogue
- `/product/oil` (also `polish`, `cream`, `mist`, `mask`, `serum`) — Product details
- `/cart` — Shopping bag
- `/checkout` — Demo checkout
- `/about` — Brand story
- `/gallery` — Gallery
- `/contact` — Contact form
- `/account` — Account UI prototype
- `/admin` — Admin dashboard UI prototype

## Important production note
This repository is a frontend prototype. Product catalogue interactions and the browser cart work locally. Booking/contact forms open a prefilled email. Account sign-in, live appointment availability, admin data, inventory synchronisation, order processing, shipping and payment are not connected to a backend. Do not accept real orders or payments until the integrations in `PROJECT-SPEC.md` are implemented and tested.

## Visual system
Ivory `#F5F1E8`, Sand `#D8C8AE`, Aegean Blue `#78949A`, Deep Sea Blue `#244D62`, Olive `#A3A58A`, White `#FFFDF8`. The interface includes motion and respects reduced-motion preferences.
