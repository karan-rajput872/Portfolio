# Portfolio Test Report

**Date:** 2026-12-29  
**Test Environment:** Node.js (`node --test`) + Local HTTP Server (`127.0.0.1:3058`) + Headless Google Chrome (`puppeteer-core`)  

---

## 1. Resume PDF Regeneration & Verification
- **Original PDF Backup:** `assets/resume/Priyanshu_Karan_Resume.backup.pdf` (`507,835` bytes)
- **Regenerated PDF:** `assets/resume/Priyanshu_Karan_Resume.pdf` (`235,950` bytes, 3 pages, A4 portrait)
- **Print Stylesheet Fix:** Added `@media print` hide rules in `css/extensions.css` for `.research-section`, `.theme-toggle-btn`, `.controls-toolbar`, and `.additional-work-wrap`.
- **Verification Results:**
  - **Text Extraction:** 100% selectable ATS-friendly text across all 3 pages; includes LearnLoop AI, FindIt, BreatheWise AI, Planet Hunters, ProofStack AI, CLICKBAIT, updated skills, 8 hackathons (upcoming event excluded), 16 certifications, and KIIT `Currently Pursuing` education (no CGPA, no graduation year, no private email).
  - **Visual Inspection:** Inspected all 3 rendered pages — clean typography, balanced margins, zero clipped text, and readable links.

---

## 2. Automated Unit, Data Integrity & Security Tests (`npm test`)

**Command:** `npm test` (`node --test tests/portfolio.test.js`)  
**Result:** **7 / 7 passed** (0 failed, 0 skipped, duration `~1.71s`)

- `JS files pass Node syntax check` — **PASS**
- `Portfolio data integrity: unique projects, valid URLs, existing assets` — **PASS**
- `Certifications integrity: all 16 files exist with zero duplicates` — **PASS**
- `Dynamic metrics match underlying records` — **PASS**
- `Privacy: private email is not exposed in frontend files` — **PASS**
- `SEO metadata and discovery files are configured` — **PASS**
- `Contact API enforces POST, validation, and honeypot safely` — **PASS**

---

## 3. End-to-End Browser Regression & Responsive Verification

- **Rendered Counts:** 9 headline projects, 2 additional academic items, 4 research cards, 9 hackathon entries, 16 certificates, `emailInDom: false`, `resumeHref: "assets/resume/Priyanshu_Karan_Resume.pdf"`.
- **Interactive Controls:** Project filter (`ml` -> 1) & search (`proofstack` -> 1), Certificate filter (`Cloud & Security` -> 3) & search (`saylor` -> 1), Project Details modal (open + Escape close), Certificate Viewer modal (open + close), Theme toggle + `localStorage` persistence across reload, Contact form client validation, and Mobile menu toggle + Escape close — **ALL PASS**.
- **Responsive Overflow (8 Viewports):** `1920px`, `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px` — **0px horizontal overflow** across all 8 widths.
- **Case Studies:** `planet-hunters.html` (`HTTP 200`), `dark-store-dairy-strategy.html` (`HTTP 200`).
- **Assets & Console:** `0` failed page assets (`Failed assets: 0`); `1` minor console 404 for default `/favicon.ico` on standalone case-study navigation (main `index.html` uses `assets/images/avatar.svg`).
