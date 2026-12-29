# Release Checklist

- [x] Original resume backed up to `assets/resume/Priyanshu_Karan_Resume.backup.pdf`
- [x] ATS-friendly resume PDF regenerated (`assets/resume/Priyanshu_Karan_Resume.pdf`, 3 pages) and verified visually + via text extraction
- [x] `npm test` passes (7/7 tests)
- [x] Headless Chrome regression & 8-viewport responsive check passes (0px overflow across `1920`–`360px`)
- [x] Private email (`priyanshukaran25@gmail.com`) absent from all frontend files and PDF resume
- [x] Canonical URL `https://portfolio-beta-eight-18.vercel.app/` set in `index.html`, `robots.txt`, `sitemap.xml`, and JSON-LD
- [x] `vercel.json` security headers & `Permissions-Policy` verified
- [x] All 16 certificate files verified on disk
- [x] Standalone case studies (`planet-hunters.html`, `dark-store-dairy-strategy.html`) return HTTP 200
- [ ] **Pending User Approval:** Stage, commit, and push local changes (`assets/resume/Priyanshu_Karan_Resume.pdf`, `css/extensions.css`, `docs/PORTFOLIO_TEST_REPORT.md`, `docs/RELEASE_CHECKLIST.md`, and optionally `assets/resume/Priyanshu_Karan_Resume.backup.pdf`) to GitHub `main` and deploy to Vercel (`https://portfolio-beta-eight-18.vercel.app/`)

## Required Vercel Environment Variables (Server-Side Only)
- `RESEND_API_KEY` — Required for `/api/contact` email delivery
- `CONTACT_RECIPIENT_EMAIL` — Optional override for recipient inbox
- `RESEND_FROM_EMAIL` — Optional verified sender domain
