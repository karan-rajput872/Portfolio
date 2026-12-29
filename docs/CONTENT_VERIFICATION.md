# Content Verification & Safeguards Log

## Verified Content Sources
- **Authoritative Data File:** `data/portfolio-data.js`
- **Canonical URL:** `https://portfolio-beta-eight-18.vercel.app/`
- **Private Email Protection:** `priyanshukaran25@gmail.com` removed from all frontend HTML, JS, CSS, SEO metadata, and rendered resume DOM; retained exclusively server-side in `api/contact.js` via `process.env.CONTACT_RECIPIENT_EMAIL`.

## Safeguards Applied to Unresolved / Sensitive Items
1. **B.Tech Dates & CGPA:** Conflicting years (`2024–Present` vs `2025–2029`) removed; displayed strictly as `2nd Year — Currently Pursuing` with no unverified CGPA or graduation year.
2. **Clone Hackathon:** Listed as `Submitted — Result Pending Verification` (scheduled decision date 31 Dec 2026; not assumed shortlisted).
3. **Hack On-Line 2027:** Listed as `Upcoming` (`27–28 February 2027`), excluded from completed competition counts.
4. **DPR Intelligence (`NHAI`):** Listed as `Repository / Prototype` with neutral architectural placeholder and no fake live demo URL.
5. **ProofStack AI:** Explicitly labeled `Deployed in Demo Mode` (`EXECUTION_MODE=demo`, `LLM_PROVIDER=none`, `IRYS_ENABLED=false`).
6. **Planet Hunters:** Distinguishes `0.6455` Standard OOF / `0.6336` Detector OOF from the `0.4214` Phase 4 portal score and notes that Phase 5 missed the portal upload deadline and Round 2 was not completed.
7. **CLICKBAIT:** Clearly identifies `Shubham-singh1712/Clickbait` as a team repository and scopes role to `Backend / Cryptography / Security`.
8. **Adobe Express Crash Course:** Issuer left omitted (`""`) because PDF stream text could not be verified.
9. **Static Resume PDF (`assets/resume/Priyanshu_Karan_Resume.pdf`):** Original file preserved untouched; on-page HTML/print resume is fully synchronized.


---

## Certificate Collection Expansion (16 → 19 Verified Credentials)

Integrated three newly supplied, verified certificates into `assets/certificates/` and `data/portfolio-data.js`:

1. **Agentic AI Hackathon '26 — Certificate of Participation**
   - **Issuer:** Product Space | **Date:** November 3, 2026 | **Certificate ID:** `PSCERT-E100181G168453`
   - **Category:** `Hackathons & Competitions` | **Asset:** `assets/certificates/agentic-ai-hackathon-26.webp`
   - **Hackathon Integration:** Linked to the existing `Product Space × Wispr Flow Agentic AI Hackathon '26` record (`LearnLoop AI (Challenge 02)`) without creating a duplicate competition entry.
2. **Mock Company Assessment - Deloitte NLA**
   - **Issuer:** Naukri Campus | **Date:** December 27, 2026 | **Certificate ID:** `6b315952f4b9ea3b9b722eaa`
   - **Category:** `Professional & Design` | **Type:** Certificate of Participation | **Asset:** `assets/certificates/naukri-campus-deloitte-nla.pdf`
   - **Accuracy Note:** Represents participation in a mock company assessment hosted by Naukri Campus (not Deloitte employment or professional certification).
3. **Data Science & Analytics**
   - **Issuer:** HP LIFE (HP Foundation) | **Date:** December 20, 2026 | **Serial Number:** `1e5e1a76-8e33-4b6c-b8a6-c9d1d36d7563`
   - **Category:** `AI & Machine Learning` | **Type:** Certificate of Completion | **Asset:** `assets/certificates/hp-life-data-science-analytics.pdf`

**Counts:** `19` total certificates (`AI & Machine Learning`: 5, `Programming & Development`: 3, `Cloud & Security`: 3, `Hackathons & Competitions`: 3, `Professional & Design`: 5). External verification URLs are omitted because none were supplied on the source documents.
