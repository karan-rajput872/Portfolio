# Release Checklist

- [x] `npm test` passes (7/7 tests)
- [x] Headless Chrome E2E & 8-viewport responsive check passes (0 console errors, 0 failed assets, 0px overflow)
- [x] Private email (`priyanshukaran25@gmail.com`) absent from all frontend files
- [x] Canonical URL `https://portfolio-beta-eight-18.vercel.app/` set in `index.html`, `robots.txt`, `sitemap.xml`, and JSON-LD
- [x] `vercel.json` security headers preserved and `Permissions-Policy` added
- [x] All 16 certificate files verified on disk
- [x] Standalone case studies (`planet-hunters.html`, `dark-store-dairy-strategy.html`) preserved
- [ ] **Pending User Approval:** Regenerate/replace `assets/resume/Priyanshu_Karan_Resume.pdf` if desired (backup first)
- [ ] **Pending User Approval:** `git add`, `git commit`, `git push origin main`, and deploy to Vercel (`https://portfolio-beta-eight-18.vercel.app/`)

## Required Vercel Environment Variables (Server-Side Only)
- `RESEND_API_KEY` — Required for `/api/contact` email delivery
- `CONTACT_RECIPIENT_EMAIL` — Optional override for recipient inbox
- `RESEND_FROM_EMAIL` — Optional verified sender domain
