# DesiLinkHub

A static, mobile-first language directory for external adult websites.

## Current build
- Responsive editorial-style home page
- 18+ confirmation gate (session only)
- Language category cards and client-side search
- About, privacy, and terms pages
- No accounts, user media uploads, video hosting, analytics, or ad scripts

## Before public launch
- The directory currently contains **no external destinations**. Add a destination only after independently checking legality, adult-only access, consent, site legitimacy, and link health.
- Configure a real operator contact address; replace the example `.example` report address in index.html.
- Review applicable laws and the current hosting and advertising provider terms. Adult-directory monetization is not assumed to be accepted.
- Age confirmation is a basic notice, not robust age verification or legal compliance by itself.
- Add and validate security headers at the hosting layer.
- Consider jurisdiction-specific legal review.

## Files
- `index.html` — main directory
- `style.css` — design and responsive layout
- `script.js` — age gate and language search
- `about.html`, `privacy.html`, `terms.html` — informational pages
