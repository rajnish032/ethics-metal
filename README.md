# Ethics Metal Forming Machinery — Website

A marketing site and product catalog built for Ethics Metal Forming Machinery, a manufacturer of hydraulic busbar processing, clinching, section bending and plate rolling machines.

## Overview

The site is a multi-page React app: a homepage with hero, about, features and a product showcase, a full product catalog with individual product detail pages, and a contact/quote-request page. Product content (titles, specs, feature lists) is data-driven from a single source file rather than hardcoded per page, so adding a new machine to the catalog doesn't require touching the listing or detail components.

## Tech stack

- **React** — function components, hooks
- **React Router** (`react-router-dom`) — page routing
- **react-router-hash-link** — smooth scrolling to in-page sections (e.g. `/#about`) from other routes
- **Tailwind CSS** — utility-first styling
- **GSAP** + `ScrollTrigger` — scroll-triggered entrance animation on the About section
- **lucide-react** / **react-icons** — icon sets

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (`http://localhost:5173` by default for Vite).

```bash
npm run build      # production build
npm run preview    # preview the production build locally
```

## Project structure

```
src/
├── assets/
│   ├── Hydromech/                  # product photography
│   ├── ETHICS METAL 2026 LOGO (1).png
│   ├── contactus_banner.jpg
│   └── productbanner.jpg
├── components/
    ├── Footer.jsx            
│   ├── Navbar.jsx 
│   └── LandingPage/
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Features.jsx
│       └── Products.jsx            # homepage product showcase (4 featured)
├── pages/
│   ├── ProductsPage.jsx            # full catalog grid
│   ├── ProductDetail.jsx           # single product page, /products/:slug
│   ├── ProductPage.jsx 
│   └── Contact.jsx
│   
├── productData/
│   └── products.js                 # single source of truth for product content
└── App.jsx                         # route definitions
```

## Routes

| Path | Page | Notes |
|---|---|---|
| `/` | Home | Hero, About, Features, Products sections |
| `/products` | Product catalog | Full grid of all products |
| `/products/:slug` | Product detail | Specs, features, model info |
| `/contactus` | Contact | Quote request form |

## Design decisions

**Data-driven product catalog.** Every product (title, image, description, specs, feature list) lives in `productData/products.js` as one array. Both the homepage showcase and the full catalog page read from it, and the detail page looks up a product by its `slug`. This was a deliberate choice over hardcoding product cards: adding, removing, or editing a machine means editing one file, not three.

**Real specifications.** Product specs and feature lists on the detail page are sourced from the company's actual product brochure rather than placeholder text, including multi-model spec tables where a single product line ships in more than one configuration (e.g. the busbar processing machine's manual vs. NC-controlled variants).

**Visual identity.** The site uses a dark, steel-and-hydraulic-orange palette instead of a generic light/blue template, intended to feel closer to the subject matter (industrial hydraulic machinery) than a default SaaS aesthetic. Monospace type is used for spec values, model codes, and labels to read like data pulled from a datasheet.

**Graceful fallbacks.** The product detail page handles an unknown `slug` with a proper not-found state rather than crashing or rendering blank, and renders conditionally around optional data (a product without a model number or spec table simply omits those sections instead of showing empty boxes).

## What I'd do with more time

- Add a search/filter control to the product catalog page once the catalog grows past a single grid's worth of items.
- Move product images and copy into a small CMS or JSON-driven build step rather than a static JS array, so non-developers could update the catalog.
- Add form validation and a real submission handler to the contact page (currently front-end only).
- Write a few component-level tests around the product lookup logic in `ProductDetail.jsx`, since that's the one place a bad data entry (mismatched or missing `slug`) would visibly break.