# Portfolio Transformation Plan

**Project:** Priyanshu Karan — Personal Developer Portfolio  
**Repository:** https://github.com/karan-rajput872/Portfolio (`main`)  
**Canonical Production URL:** https://portfolio-beta-eight-18.vercel.app/  
**Last Updated:** 2026-12-29  

---

## 1. Initial Architecture & Baseline Audit

### Technology Stack
- **Frontend:** Semantic HTML5 (`index.html`), CSS3 (`style.css`, 4,944 lines), Vanilla ES6+ JavaScript (`script.js`, 3,513 lines), Lenis v1.1.18 (`assets/vendor/lenis.min.js`).
- **Backend / Dev:** Node.js HTTP server (`server.js`), Vercel Serverless Function (`api/contact.js`) using Resend email API (`RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`, `RESEND_FROM_EMAIL`).
- **Deployment Config:** `vercel.json` (`cleanUrls: true`, security headers).
- **Standalone Case Studies:** `planet-hunters.html`, `dark-store-dairy-strategy.html`.

### Existing Functionality Baseline
- Sticky navbar with scrollspy, mobile menu toggle, scaleX scroll progress bar, back-to-top button, Lenis smooth scroll (`lerp: 0.055`, `wheelMultiplier: 0.70`), `IntersectionObserver` scroll reveals, `prefers-reduced-motion` support.
- Dynamic sections rendered from `portfolioData` in `script.js`: Stats, About, Skills, Projects (6 cards + Project Details modal), Certifications (16 verified PDF/image assets + Certificate Viewer modal), Education, Achievements (3 entries), Resume (print + PDF download), Contact form (`/api/contact`).

### Identified Issues & Content Gaps
1. **Monolithic Architecture:** `script.js` mixes all data, templates, and UI behavior in 3,513 lines.
2. **Missing Major Projects:** `LearnLoop AI`, `BreatheWise AI`, `ProofStack AI`, and `DPR Intelligence` are absent from `portfolioData.projects`.
3. **Missing Sections & Interactive Controls:** No project category filters/search, no dedicated Research & Engineering section, no certificate search/category filters, and no light/dark theme toggle.
4. **Hardcoded Metrics & Stale Links:** `stats` has hardcoded values; `findit-smart` link 404s (real repo is `findit-smart-lost-and-found`); `og:url`/`twitter:url` point to GitHub Pages instead of `https://portfolio-beta-eight-18.vercel.app/`; missing `robots.txt`, `sitemap.xml`, canonical tag, and JSON-LD.
5. **Privacy Leak:** `priyanshukaran25@gmail.com` is exposed in client-side `script.js` and rendered resume DOM.
6. **Conflicting Education Dates:** `index.html` says `2024–Present` while `script.js` says `2025–2029`.
7. **Outdated Resume:** `Priyanshu_Karan_Resume.pdf` and `renderResume()` omit newer AI/ML & full-stack projects and updated skills.
8. **No Automated Test Suite:** `package.json` lacks a `test` script for data integrity, HTML/JS syntax, or responsive/accessibility verification.

---

## 2. Planned Improvements & Phase Completion Status

| Phase | Scope | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Repository Understanding & Baseline Audit | **Completed** | Baseline inspected; transformation plan created. |
| **Phase 2** | Content Reconstruction & Modular Data Layer (`data/portfolio-data.js`) | **Completed** | Authoritative data model, computed metrics, 0 exposed private email. |
| **Phase 3** | Design System & Light/Dark Theme Tokens (`css/extensions.css`, `js/theme.js`) | **Completed** | CSS custom properties, theme persistence, no-flash init. |
| **Phase 4** | Frontend Modularization & Section Upgrades | **Completed** | Filters, Research section, 9-item Hackathon timeline, Cert gallery, Resume. |
| **Phase 5** | Image & Asset Optimization | **Completed** | LearnLoop, BreatheWise, ProofStack screenshots; lazy loading. |
| **Phase 6** | Responsiveness & WCAG 2.2 AA Accessibility | **Completed** | 8 breakpoints (1920px down to 360px), 0px overflow, keyboard & ARIA checks. |
| **Phase 7** | SEO, Canonical Metadata, `robots.txt`, `sitemap.xml`, JSON-LD | **Completed** | Canonical `https://portfolio-beta-eight-18.vercel.app/`. |
| **Phase 8** | Security, Privacy & Production Hardening | **Completed** | Client-side email removed; `Permissions-Policy` added in `vercel.json`. |
| **Phase 9** | Performance & Code Quality | **Completed** | Modular data layer, zero layout thrash, 0 console errors. |
| **Phase 10** | Automated Testing & Regression Verification | **Completed** | `tests/portfolio.test.js` (7/7 pass) + Chrome E2E + `docs/PORTFOLIO_TEST_REPORT.md`. |
| **Phase 11** | Final Design & Content Quality Audit | **Completed** | Recruiter/judge truthfulness audit completed; mobile flex overflow fixed. |
| **Phase 12** | Release Preparation & Documentation | **Completed (Local)** | Docs & checklist ready; awaiting user approval to commit/push/deploy. |

---

## 3. Known Risks & Safeguards
- **Git & Deployment:** Never commit, push, or deploy without explicit user approval.
- **Original Resume Backup:** Preserve a backup of `assets/resume/Priyanshu_Karan_Resume.pdf` before any replacement, or keep existing PDF intact if replacement requires confirmation.
- **Truthfulness:** Never invent metrics, awards, graduation dates, CGPA, or live URLs (e.g., DPR Intelligence remains `Repository / Prototype`; ProofStack AI explicitly notes `Demo Mode`; Planet Hunters notes `0.4214` portal score vs `0.6455` OOF).
- **Private Email:** `priyanshukaran25@gmail.com` must NOT appear in `index.html`, `data/`, `js/`, `script.js`, or SEO structured data.
