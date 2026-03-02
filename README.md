# Klinik Mutiara — Next.js Website

A beautiful, fully responsive Next.js website for Klinik Mutiara GP Clinic.

## Features

- ✅ English / Bahasa Malaysia language toggle
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ WhatsApp click-to-chat link
- ✅ Office phone click-to-call
- ✅ Email link
- ✅ Google Maps + Waze navigation links
- ✅ Static Google Reviews display
- ✅ Facebook link
- ✅ All 9 services listed
- ✅ Scroll reveal animations
- ✅ SEO metadata
- ✅ Tailwind CSS styling

## Pages

| Page | Route |
|------|-------|
| Homepage | `/` |
| Services | `/services` |
| About | `/about` |
| Reviews | `/reviews` |
| Location | `/location` |
| Contact | `/contact` |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
klinik-mutiara/
├── app/
│   ├── layout.tsx          # Root layout (fonts, navbar, footer)
│   ├── globals.css         # Global styles + Tailwind
│   ├── page.tsx            # Homepage
│   ├── services/page.tsx   # All 9 services
│   ├── about/page.tsx      # About clinic
│   ├── reviews/page.tsx    # Patient reviews
│   ├── location/page.tsx   # Map + directions
│   └── contact/page.tsx    # Contact methods
├── components/
│   ├── Navbar.tsx          # Navigation with mobile menu
│   ├── Footer.tsx          # Site footer
│   ├── ContactCard.tsx     # Reusable contact info card
│   ├── SectionHeader.tsx   # Reusable section headers
│   ├── RevealWrapper.tsx   # Scroll animation wrapper
│   └── Providers.tsx       # Client context providers
├── lib/
│   ├── constants.ts        # Clinic data, services, reviews
│   ├── LangContext.tsx     # Language toggle context
│   └── useReveal.ts        # Scroll reveal hook
└── public/
    └── logo.png            # Klinik Mutiara logo
```

## Customisation

All clinic data (phone numbers, address, services, reviews) is centralised in:
```
lib/constants.ts
```

Update this file to change any clinic information.

## Deployment

Deploy easily to **Vercel** (recommended for Next.js):
1. Push to GitHub
2. Import on vercel.com
3. Deploy — zero config needed!
