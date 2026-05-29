# Studio Lane — futuristic modular-interiors web app

A dark, neon-glass, heavily-animated single-page React app inspired by premium
modular-interior studios. Built with **Vite + React**, **Framer Motion**,
**Lenis** smooth scroll, custom magnetic cursor, 3D tilt cards, scroll-reveal,
animated counters, a **WhatsApp** click-to-chat launcher, and a working
**email contact form** (via Web3Forms — no backend needed).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in /dist
npm run preview  # preview the production build
```

> Node 20.19+ or 22.12+ recommended.

## Two things to configure — `src/config.js`

1. **WhatsApp number** — set `whatsapp.number` in full international format,
   digits only (e.g. `91XXXXXXXXXX`). Powers the floating button + every
   "Chat on WhatsApp" link.

2. **Email (contact form)** — create a free access key at
   [web3forms.com](https://web3forms.com) and paste it into
   `web3formsAccessKey`. Form submissions are then emailed to the address you
   registered the key with. The key is safe to expose client-side.

Also update `email`, `social` links and `brand` in the same file.

## Swapping in real photos

Portfolio cards use gradient placeholders. In
`src/components/Portfolio.jsx`, add an `img: "https://..."` (or a local
imported image) to any project object to use a real photo.

## Structure

```
src/
  config.js              # brand, WhatsApp number, Web3Forms key
  index.css              # design system (tokens, cursor, buttons, aurora)
  App.css                # all section styles
  App.jsx                # page assembly
  components/
    SmoothScroll, CustomCursor, ScrollProgress, Background, MagneticButton,
    Reveal, TiltCard, Navbar, Hero, Marquee, Services, Portfolio, Process,
    Stats, Testimonials, Contact, WhatsAppButton, Footer
```
