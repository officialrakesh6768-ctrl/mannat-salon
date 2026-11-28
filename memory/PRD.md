# PRD — Mannat Hair & Beauty Salon Website

## Original problem statement
Build a sophisticated, modern, premium editorial website for Mannat Hair & Beauty Salon (ref: salon64.ca; headline "A little time, beautifully spent."). Palette: #EEE5D8, #BD7B68, #30251F, #FFFFFF, #8C7B70. Serif (Cormorant Garamond) + Inter. Sections: Nav, Hero, About ("Beauty, in your own time."), Services (Threading & Eyebrow, Waxing, Facials, Laser, Women's Hair, Men's Hair — "Contact for Pricing", no invented prices), Gallery, Why Choose Us ("The Art of Looking Your Best."), Appointment enquiry form (name, email, phone, service, date, message; "REQUEST YOUR APPOINTMENT"), Contact (Kiranvirbrar@yahoo.ca, +1 604-372-4375), Footer. EmailJS via env vars with template vars {{name}} {{email}} {{phone_number}} {{service}} {{message}}. Minimal animation only, reduced-motion respected. HIGHEST PRIORITY: deliver a complete downloadable ZIP + README.

## Architecture
- Frontend-only React (CRA/craco) single page; framer-motion for subtle fades; @emailjs/browser in src/lib/emailService.js
- Content in src/data/site.js; components in src/components/site/
- Optional env: REACT_APP_SALON_ADDRESS (map), REACT_APP_INSTAGRAM_URL / FACEBOOK / TIKTOK
- Backend template untouched (not used)

## Implemented (2026-11-28)
- All sections built and responsive; enquiry forms with validation and success/error states (forms show a "call/email us" message until EmailJS keys are set)
- ZIP export at /mannat-salon-website.zip (frontend/public), README with setup and deploy steps

## Backlog
- P0: The salon owner adds EmailJS keys; real salon photos; address for the map
- P1: Social links; favicon/logo
- P2: Testimonials, separate service pages for SEO
