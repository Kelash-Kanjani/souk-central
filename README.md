# Souk Central — Multi-Vendor E-Commerce Website

Week 02 Task, Aptura Tech Solutions 1-Month Internship (Batch 02)
Built by **Kelash Kanjani** — BS Computer Science, Iqra University

A fully responsive multi-vendor marketplace front end, built around a digital-bazaar
concept: independent Pakistani vendors (weavers, spice grinders, silversmiths, potters,
leatherworkers) sell through a single storefront, organized like stalls in a bazaar.

## Live pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero, category strip, featured products, vendor spotlight |
| Shop / Product Listing | `products.html` | Category, price and rating filters, live search, sorting |
| Product Details | `product-details.html?id=p1` | Gallery, quantity selector, tabs, related products |
| Vendors | `vendor.html` / `vendor.html?id=v1` | Vendor directory and individual vendor profile |
| Cart | `cart.html` | Line items, quantity controls, live totals |
| Wishlist | `wishlist.html` | Saved items, move-to-cart |
| Contact | `contact.html` | Validated enquiry form |

## Features

- Fully responsive layout (375px – 1920px+), hamburger nav below 900px
- Dark / light mode toggle, persisted in `localStorage`, respects system preference on first visit
- Cart and wishlist persisted in `localStorage`, synced live across every page via header badge counts
- Client-side form validation on the contact form (required fields, email/phone format, minimum length) with inline error messages
- Live filtering, sorting and search on the product listing page
- Toast notifications for cart/wishlist actions, with dedicated empty states
- Accessible markup: skip-to-content link, `aria-label`s on icon buttons, visible focus states, semantic headings

## Tech stack

Plain HTML5, CSS3 (one shared design-token system in `assets/css/styles.css`), and
vanilla JavaScript (`assets/js/data.js` for the product/vendor catalog,
`assets/js/app.js` for theme, nav, cart, wishlist and form logic). No build step,
no framework, no backend — product/vendor data is defined in `data.js` as a stand-in
for a real API.

## Running it locally

No build tools required. Either:

1. **Open directly** — double-click `index.html` (all features work except that the
   browser will block `file://` fetches in some setups; a local server is safer), or
2. **Serve it** — from this folder, run:
   ```
   python3 -m http.server 8000
   ```
   then open `http://localhost:8000` in your browser.

## Project structure

```
souk-central/
├── index.html
├── products.html
├── product-details.html
├── vendor.html
├── cart.html
├── wishlist.html
├── contact.html
├── assets/
│   ├── css/styles.css       # design tokens + all component styles
│   ├── js/data.js           # product & vendor catalog
│   └── js/app.js            # theme, nav, cart, wishlist, toast, form validation
├── screenshots/             # final-output screenshots (desktop, dark mode, mobile)
└── documentation/
    ├── doc.html                          # source for the documentation PDF
    ├── Souk-Central-Documentation.pdf    # performance analysis, scaling plan, responsive report
    └── screenshots/                      # screenshots embedded in the PDF
```

## Documentation

See `documentation/Souk-Central-Documentation.pdf` for:
- Full feature checklist and page-by-page breakdown
- Screenshots (desktop, dark mode, mobile)
- **Question 1** — five performance bottlenecks found via Chrome DevTools and how each was fixed
- **Question 2** — architecture plan for scaling from 500 to 100,000 daily visitors (performance, SEO, accessibility, responsive design)
- Responsive testing report across five breakpoints
- Deliverables checklist

## Notes

- Product imagery is rendered as lightweight inline SVG placeholders rather than
  photography, so the demo has zero image payload — the documentation PDF explains
  the production image pipeline this would be replaced with.
- Checkout is a demo action (shows a confirmation toast) since no backend/payment
  gateway was in scope for this task.
