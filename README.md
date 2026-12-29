# Priyanshu Karan — Developer Portfolio

Personal developer portfolio showcasing full-stack applications, applied AI/agentic systems, machine learning research, hackathon experiences, and verified certifications.

- **Production URL:** https://portfolio-beta-eight-18.vercel.app/
- **GitHub:** https://github.com/karan-rajput872
- **LinkedIn:** https://www.linkedin.com/in/priyanshu-karan-417202390/

## Tech Stack
- **Frontend:** Semantic HTML5, CSS3 (custom design tokens + dark/light theme), Vanilla ES6+ JavaScript, Lenis v1.1.18
- **Backend / API:** Node.js local dev server (`server.js`), Vercel Serverless Function (`api/contact.js`) with Resend email delivery
- **Testing:** Node built-in test runner (`node --test`)

## Project Structure
- `index.html` — Main portfolio document, SEO metadata, JSON-LD, and accessible section shells
- `data/portfolio-data.js` — Single source of truth for profile, projects, research, hackathons, skills, certifications, education, and computed metrics
- `js/theme.js` — Dark/light theme controller with system preference & `localStorage` persistence
- `script.js` — Dynamic rendering, filtering/search, modals, Lenis smooth scroll, and contact form handling
- `style.css` & `css/extensions.css` — Design tokens, light/dark themes, responsive layout, and print styles
- `api/contact.js` — Rate-limited, honeypot-protected contact endpoint
- `tests/portfolio.test.js` — Automated syntax, data integrity, privacy, SEO, and API tests
- `planet-hunters.html`, `dark-store-dairy-strategy.html` — Standalone case-study pages

## Local Development & Testing
```powershell
npm run dev     # Start local server at http://localhost:3000
npm test        # Run automated data, privacy, SEO, and API tests
```

## Vercel Environment Variables
Configure these in Vercel Project Settings (never commit `.env`):
- `RESEND_API_KEY`
- `CONTACT_RECIPIENT_EMAIL` (optional)
- `RESEND_FROM_EMAIL` (optional)
