# Production integration notes

Nothing here is deployed automatically. Integration requires Central Engineering review and founder approval.

## 1. Recommended security headers (set at the static host)
The export uses no inline event handlers, no `eval`, no remote scripts. Next.js inlines small bootstrap scripts, so either allow hashes (preferred, generate at build) or `'unsafe-inline'` for `script-src` as a transitional step.

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
Cache-Control: /_next/static/* → public, max-age=31536000, immutable; HTML → no-cache
```
Do not weaken any existing production header; merge with the stricter existing policy.

## 2. Publication configuration
- Preview (default): no env vars ⇒ `noindex`, robots disallow, empty sitemap.
- Approved publication: `NEXT_PUBLIC_ALLOW_INDEXING=true`, `NEXT_PUBLIC_SITE_URL=https://odernow.io`, and add approved paths to `src/content/routes.ts › approvedRoutes`. Review-only legal layouts stay `noindex` regardless.

## 3. Enquiry integration contract (currently disconnected)
Before `integrations.enquiryEndpoint` is set, the owner must approve:
1. **Destination** — the system that receives enquiries (must not be the privacy mailbox unless approved).
2. **Consent text** — final wording linked to the approved Privacy notice.
3. **Validation** — server-side re-validation of: business (2–120 chars), type (enum), outlets (enum), region, name, email (RFC-like), phone (required if method = phone), interests (enum list), method (email|phone), consent (true), enquiry kind (prospect|support|partner).
4. **Delivery confirmation** — the success screen may only claim receipt after a confirmed 2xx from the destination; replace the "Synthetic completion" panel.
5. **Abuse protection** — rate limiting / bot protection chosen by engineering.
6. **No persistence in the browser** — keep the current behaviour (no localStorage/cookies).

## 4. Sign-in
`SignInDialog` offers owner / staff / recovery paths with no inputs. Set `integrations.merchantSignInUrl` and `staffSignInUrl` to the approved application URLs; links open with `rel="noopener"`. Credentials must never be posted to the corporate site.

## 5. Legal
Replace `/legal/*` review layouts by linking the footer Legal group to the existing approved Privacy, Terms and Legal Notice URLs (edit `legalPages` in `src/content/site.ts`). Add cancellation/refund or grievance notices only when separately approved.

## 6. Commercial data
`planFamilies[].price` in `src/components/Blocks.tsx` is `null` ⇒ "Pricing on request". When the INR/AED price book is approved, supply total contract price, duration and currency; do not imply monthly billing for annual contracts.

## 7. Internationalisation readiness
`<html lang="en-IN" dir="ltr">` is set in the layout; layouts use logical CSS where it matters and content lives in typed modules, so locale folders/`dir="rtl"` can be added without restructuring. No region or language selector is shown until markets are approved.
