<div align="center">

# sakan.bh 🇧🇭

### Real flats. Real owners. No agents.

Verified, no-agent-fee flat listings for Bahrain — map search, WhatsApp contact tracking, and reviews.

<!-- Add a hero screenshot here. Create a `screenshots/` folder in your repo root, 
     drop your home.png in it, and this will render automatically. -->
![Homepage screenshot](./screenshots/home.png)

</div>

> 🚧 **This is a demo build.** The frontend runs on realistic mock data — no live backend is connected yet. See [How to Run](#how-to-run-the-project) for details.

## Short Intro

Finding a flat to rent in Bahrain usually means scrolling endless Facebook groups, DMing strangers for a phone number, and showing up in person only to find the place was rented weeks ago. **sakan.bh** is a concept for fixing that: a single, map-based place to browse real flats for rent — personally verified, with no agent commission, and a built-in signal for how much genuine interest each listing is getting.

This repo is a working demo of the idea: a full React frontend with a map-first browsing experience, contact tracking, and reviews — built solo, fast, to test the concept before committing serious time to a full production build.

## Tech Used

- **Frontend:** React (Vite) + React Router
- **Map:** Leaflet + OpenStreetMap tiles (English-language layer, bounded to Bahrain)
- **Backend (built, not yet connected):** Django + Django REST Framework
- **Styling:** Hand-built design system — no UI framework — deep teal / warm sand / gold palette, Sora + Inter typography
- **Data (current demo):** In-memory mock data layer standing in for the REST API

## Features (What Users Can Do)

- **Browse listings** on an interactive map of Bahrain, restricted to the country's bounds so you can't accidentally scroll off into the ocean or the rest of the world
- **Filter** by area, price range, bedrooms, and furnished/semi-furnished/unfurnished status
- **See verified listings** flagged with a badge — meaning someone (me) actually called and confirmed the flat is real and available
- **See live interest** — each listing shows how many people have contacted about it, so you know if something's in demand before you even reach out
- **Reveal an owner's contact number** with one tap, without the number being publicly scraped off the page by default
- **Log in** to leave a star rating and written review — gated to real accounts, not anonymous drive-bys
- **Report a listing** as stale, fake, or otherwise wrong, flagged clearly but quietly so it doesn't compete with the main actions on the page

<div align="center">

<!-- Second screenshot: drop your listing.png in the same screenshots/ folder -->
![Listing detail screenshot](./screenshots/listing.png)

</div>

## The Process

This was built under a real time constraint — the goal was a live, convincing demo in about 5 hours, not a finished product. That reshaped almost every decision:

1. **Scoped ruthlessly.** No self-serve landlord accounts for v1 — I personally source, verify, and post every listing myself (a "concierge model," the same approach early Airbnb used to solve the two-sided cold-start problem).
2. **Mock data first, real backend second.** Rather than fight Django setup, CORS, and hosting under a deadline, the entire demo runs on a mock API layer with the exact same function signatures as the real one — meaning the actual production frontend code is what you're looking at, not a throwaway prototype.
3. **Iterated with AI as a build partner**, not just a code generator — using Claude for early product/market thinking (working out the actual differentiation vs. established players like Property Finder and Bayut), Claude Code for hands-on implementation inside the real codebase, and Claude Design for visual exploration.
4. **Fixed real bugs as they surfaced from actual use** — a leftover contradictory message from an earlier version of the review-gating logic, a map rendering over the header on scroll, Arabic map labels needing an explicit English tile source — the kind of thing you only catch by actually clicking through your own product.

## What I Learnt

- **A two-sided marketplace's hardest problem isn't the UI, it's the cold start** — deciding to personally verify and post listings myself, instead of waiting for landlords to self-register, was the single most important product decision, not a technical one.
- **"Verified" only means something if you can define exactly what it checks** — the badge here means *I personally confirmed this listing is real*, not an automated stamp, and being honest about that distinction matters.
- **Every trust feature has a friction cost**, and they trade off against each other constantly — phone verification vs. no friction, login-gated reviews vs. anonymous ease, full contact numbers visible vs. tracked "reveal" taps. There's rarely a free win.
- **Review fraud is a manageable problem, not a solvable one** — even platforms far bigger than this can't verify a review's honesty, only that a reviewer is a real, distinct person who engaged with the listing.
- **Building against mock data that mirrors your real API contract is a genuinely good demo strategy**, not a shortcut — it let the actual production frontend get built and battle-tested without a working backend blocking progress.

## How It Could Be Improved

- **Connect the real Django REST API** — it's built (models, serializers, views, admin) but not yet wired to the frontend; that's the next concrete step, not a redesign.
- **Real phone verification (OTP)** at review time, replacing the current login-only gate, once volume makes manual review-moderation impractical.
- **Move photo storage off local/browser storage** to something like Cloudinary once real image uploads are needed.
- **Automate stale-listing detection** (auto-flag listings older than ~7 days for re-confirmation) instead of manually eyeballing dates in Django admin.
- **Paid lister accounts** once the free version proves it gets real usage — self-serve landlord posting with a subscription, rather than me manually onboarding every listing forever.
- **Real deployment** — Render/Railway for the backend, Vercel/Netlify for the frontend, both free-tier to start.

## How to Run the Project

**Quick demo (no backend needed):**
```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install react-router-dom axios leaflet react-leaflet
# copy in this repo's src/ files, overwriting the defaults
npm run dev
```
The app runs entirely on mock data out of the box — no environment variables or database required.

**Full stack (once the backend is wired in):**
```bash
# backend
python -m venv venv && source venv/bin/activate
pip install django djangorestframework django-cors-headers pillow
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# frontend
cd frontend
npm install
npm run dev
```
Then switch the two mock-data imports in `HomePage.jsx` and `ListingDetail.jsx` from `../mockApi` to `../api`.

## License

All rights reserved. This repository is public for portfolio and demonstration purposes. Please reach out if you're interested in using, contributing to, or licensing this project.

---

<div align="center">

*Solo project by Mirza Abdul Karim. Feedback and issues welcome — this is very much a work in progress.*

</div>
