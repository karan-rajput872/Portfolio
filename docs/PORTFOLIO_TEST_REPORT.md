# Portfolio Test Report

**Date:** 2026-12-29  
**Test Environment:** Node.js (`node --test`) + Local HTTP Server (`127.0.0.1:3055`) + Headless Google Chrome (`puppeteer-core`)  

---

## 1. Automated Unit, Data Integrity & Security Tests (`npm test`)

**Command:** `npm test` (`node --test tests/portfolio.test.js`)  
**Result:** **7 / 7 passed** (0 failed, 0 skipped, duration `~1.92s`)

- `JS files pass Node syntax check` (`data/portfolio-data.js`, `js/theme.js`, `script.js`, `api/contact.js`, `server.js`) — **PASS**
- `Portfolio data integrity: unique projects, valid URLs, existing assets` (9 projects, unique IDs/slugs, HTTPS links, existing cover images & case study pages) — **PASS**
- `Certifications integrity: all 16 files exist with zero duplicates` — **PASS**
- `Dynamic metrics match underlying records` — **PASS**
- `Privacy: private email is not exposed in frontend files` — **PASS**
- `SEO metadata and discovery files are configured` (`canonical`, JSON-LD, `robots.txt`, `sitemap.xml`, no obsolete GitHub Pages canonical) — **PASS**
- `Contact API enforces POST, validation, and honeypot safely` (405 on GET, 400 on invalid input, 200 on honeypot) — **PASS**

---

## 2. End-to-End Browser & Responsive Verification (Headless Chrome)

**Result:** **ALL CHECKS PASSED** (`0` console errors, `0` failed network assets)

- **Rendered Counts:** 9 headline projects, 2 additional academic items, 4 research cards, 9 hackathon entries, 16 certificates, `emailExposed: false`.
- **Project Filter & Search:** `ml` filter -> `1` card; `"learnloop"` search -> `1` card.
- **Certificate Filter & Search:** `AI & Machine Learning` filter -> `4` cards; `"opswat"` search -> `1` card.
- **Modals:** Project Details modal opens and closes via `Escape`; Certificate Viewer modal opens and closes cleanly.
- **Theme Toggle:** Switches `data-theme` to `light`, persists `portfolio_theme="light"` in `localStorage`, and toggles back to `dark`.
- **Responsive Overflow (8 Viewports):**
  - `1920px`: `0px` overflow
  - `1440px`: `0px` overflow
  - `1280px`: `0px` overflow
  - `1024px`: `0px` overflow
  - `768px`: `0px` overflow
  - `430px`: `0px` overflow
  - `390px`: `0px` overflow *(fixed flex-row wrapping on `.exp-item-row` & `.resume-entry-header`)*
  - `360px`: `0px` overflow

---

## 3. Known Limitations & Unexecuted External Checks
- Live Resend email delivery (`POST /api/contact` with real `RESEND_API_KEY`) was not sent to avoid spamming production email; `api/contact.js` HTTP method, validation, and honeypot behavior were verified in unit tests.
- External project test suites (`LearnLoop AI`, `BreatheWise AI`, `FindIt`, `ProofStack AI`) were not re-executed inside this repository, so historical test counts are not advertised as live passing badges.
- Static PDF `assets/resume/Priyanshu_Karan_Resume.pdf` was preserved untouched pending user approval to regenerate/replace.
