# Mannat Hair & Beauty Salon — Website

Editorial, single-page React website for Mannat Hair & Beauty Salon.
Palette: Warm Ivory `#EEE5D8`, Soft Terracotta `#BD7B68`, Dark Espresso `#30251F`, White `#FFFFFF`, Muted Taupe `#8C7B70`.
Fonts: Cormorant Garamond (headings) + Inter (body), loaded from Google Fonts in `frontend/public/index.html`.

## Project structure

```
frontend/
  public/
    index.html            SEO meta tags, fonts
    images/               All website photos (optimized JPGs)
  src/
    App.js / App.css      App shell + all site styling (colours, type, buttons, form)
    pages/Home.jsx        Page composition
    data/site.js          Business info, services, gallery, "why us" content (edit text here)
    lib/emailService.js   EmailJS integration (isolated utility)
    components/site/      Navbar, Hero, About, Services, Gallery, WhyUs,
                          Booking, EnquiryForm, Contact, Footer, Reveal
backend/                  FastAPI template (NOT required — the website is frontend-only)
```

The homepage includes short previews linking to the dedicated `/about`, `/services`, `/gallery`, and `/contact` pages.

## Run locally

Requirements: Node.js 18+ and Yarn.

```bash
cd frontend
yarn install
cp .env.example .env.local     # then fill in your EmailJS values
yarn start                     # http://localhost:3000
```

Production build:

```bash
yarn build                     # output in frontend/build
```

## EmailJS setup

1. Create an account at https://www.emailjs.com, add an Email Service and an Email Template.
2. In the template use these variables:
   `{{name}}`, `{{email}}`, `{{phone_number}}`, `{{service}}`, `{{message}}`
   (optional: `{{appointment_date}}` — the preferred date is also included at the top of `{{message}}`).
3. Set these environment variables (in `.env.local` locally, or in your hosting dashboard):

```
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

4. Rebuild / restart. Until these are set, the forms validate normally but show a friendly
   message asking visitors to call or email instead.

Both the Appointment form and the Contact form use `src/lib/emailService.js` (the Contact form sends `service` = "General Enquiry" when none is chosen).

## Optional settings

```
REACT_APP_SALON_ADDRESS=Full street address   # shows address + Google Map in Contact
REACT_APP_INSTAGRAM_URL=https://...           # social links only appear when set
REACT_APP_FACEBOOK_URL=https://...
REACT_APP_TIKTOK_URL=https://...
```

## Deploy to Netlify

Import this repository in Netlify. The checked-in `netlify.toml` configures the
frontend base directory, `yarn build` command, `build` publish directory, and
the rewrite needed for React Router routes such as `/services` to work on
direct visits and page refreshes.

Add any EmailJS or optional settings above in the site's Netlify environment
variables before deploying. Netlify will rebuild the site when you push
changes to the connected branch.

The generated site can also be hosted on other static hosts using the
`frontend` directory and the `yarn build` command.

## Content & images

- Edit all text, services and gallery items in `frontend/src/data/site.js`.
- Photos in `frontend/public/images/` are Unsplash stock placeholders — replace them with your own salon photos using the same file names.
- Prices are intentionally shown as "Contact for Pricing".
