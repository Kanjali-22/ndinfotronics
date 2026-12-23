# Neuro Dynamic Infotronics – Final Website Audit

Audit date: 23 December 2026

Status labels used in this report:

- **PASS**: verified during this audit
- **FIXED**: a confirmed issue was corrected and rechecked
- **WARNING**: verified limitation that does not by itself stop local operation
- **BLOCKED**: production launch cannot proceed until this is resolved
- **NOT TESTED**: not verified in this audit

## 1. Overall project status

**BLOCKED for production launch.**

The implemented website is locally runnable. Completed pages, routing, themes, forms, and the Rails API were inspected and tested. Production launch is blocked by unfinished pages, draft legal copy, dummy contact details, unconfigured email delivery, and an unset production site URL.

No new pages were created. The approved visual design was preserved except for confirmed accessibility contrast fixes.

## 2. Pages tested

| Page | Result | Notes |
|---|---|---|
| `/` | PASS | Homepage loaded with one H1 and expected sections. |
| `/about` | PASS | About page loaded with unique title and H1. |
| `/services` | PASS | Services overview loaded. |
| `/services/web-development` | PASS | Completed service detail page loaded. |
| `/portfolio` | PASS | Portfolio loaded; category filters changed the visible cards. |
| `/process` | PASS | Process page and timeline loaded. |
| `/contact` | PASS | Contact page and form loaded. |
| `/get-a-quote` | PASS | Quote page and form loaded. |
| `/privacy-policy` | WARNING | Draft legal page loaded and is `noindex,follow`. |
| `/terms` | WARNING | Draft legal page loaded and is `noindex,follow`. |
| `/careers` | BLOCKED | Route loads a “Coming next” placeholder. No careers form exists. |
| `/services/software-development` | BLOCKED | Placeholder page. |
| `/services/ecommerce-development` | BLOCKED | Placeholder page. |
| `/services/mobile-app-development` | BLOCKED | Placeholder page. |
| `/services/wordpress-development` | BLOCKED | Placeholder page. |
| `/services/ai-automation` | BLOCKED | Placeholder page. |
| `/services/digital-marketing` | BLOCKED | Placeholder page. |
| `/services/ui-ux-design` | BLOCKED | Placeholder page. |
| `/blog` | WARNING | Blog was previously removed. The route shows the 404 page. |
| `/blog/:slug` | WARNING | Invalid and sample blog slugs show the 404 page. |
| Unknown routes | PASS | `/this-page-does-not-exist` and `/missing` show the 404 page. |

## 3. Routes verified

**PASS** for implemented routes in the Vite dev server and the production preview server.

Verified:

- Direct load of every listed main route
- Direct load of every listed service detail route
- `/privacy` redirects to `/privacy-policy`
- Browser back and forward navigation
- Nested route refresh in Vite
- Production preview SPA fallback: nested routes returned HTTP 200 HTML, including `/contact`, `/get-a-quote`, `/services/web-development`, `/careers`, `/blog`, and `/missing`
- `robots.txt` and `sitemap.xml` served from the preview build

**WARNING:** `/blog` and `/blog/:slug` are not implemented. They currently resolve to the 404 page, which is appropriate not-found behavior for a removed section.

## 4. UI/UX issues found and fixed

| Item | Status | Notes |
|---|---|---|
| Header logo, nav, services dropdown, mobile drawer | PASS | Verified on desktop and mobile widths. Dropdown opened and navigated to Web Development. |
| Sticky header | PASS | Header remained sticky during page checks. |
| Active navigation | PASS | About Us showed the current state on `/about`. |
| Footer company links and legal links | PASS | Footer links were present. Social icons stayed hidden because official social URLs are not configured. |
| Dummy contact details in footer and contact page | WARNING | Display values are `hello@example.com`, `+91 00000 00000`, and `123 Example Street, Sample City`. These are placeholders, not verified official details. |
| Custom cursor | PASS | 27px circle in both themes. Dark theme used the accent border. Cursor is disabled unless `(pointer: fine)` and `(hover: hover)` match. |
| Touch-device cursor on a physical phone | NOT TESTED | Code path exists; a real touch device was not used. |
| Dark starfield / light particle background | PASS | Theme-specific particle backgrounds were present in earlier visual checks and remained part of the hero implementation. |
| Scroll reveal fallback | FIXED | Reveal forces content visible after 1200ms if `whileInView` does not fire. |
| Homepage list semantics | FIXED | Process and approach lists no longer wrap list items in non-list reveal nodes. |
| Homepage service link text | FIXED | Service cards now use descriptive “Learn more about …” text. |
| Terms leftover blog wording | FIXED | Terms no longer mention articles after the blog was removed. |
| Skip link | FIXED | Skip link is present. `#main-content` is focusable. Keyboard focus reached the skip link. |
| Mobile drawer focus trap | FIXED | Drawer traps focus, restores focus, and closes on Escape. |

## 5. Responsive testing results

Horizontal overflow was checked with `scrollWidth` versus viewport width.

| Width | Pages checked | Result |
|---|---|---|
| 1440px | Home, About, Services, Web Development, Portfolio | PASS |
| 1280px | Home, Contact | PASS |
| 1024px | Home, Process, Portfolio | PASS |
| 768px | Home, Contact, Quote | PASS |
| 430px | Home, Contact | PASS |
| 390px | Home, Contact, Quote, Software Development placeholder | PASS |
| 375px | Home, Process | PASS |
| 320px | Home, About, Services, Portfolio, Process, Web Development, Contact, Quote, Privacy, Terms, Careers, 404 | PASS |

**WARNING:** Not every page was rechecked at every listed width. The pages above were the ones actually measured. No horizontal overflow was found on the measured combinations.

Navbar behavior:

- Desktop navigation appeared at 1280px and 1440px.
- Mobile menu appeared below the `xl` breakpoint.

## 6. Theme testing results

| Check | Status | Notes |
|---|---|---|
| Dark background `#0B1424` | PASS | Computed body background was `rgb(11, 20, 36)`. |
| Light background | PASS | Computed body background was white. |
| Theme toggle | PASS | Toggle switched from light to dark and updated the button label. |
| Theme persistence | PASS | `localStorage` stored `ndi-theme=dark` after the toggle. Earlier checks also confirmed light-theme persistence across navigation. |
| Dark logo asset | PASS | Dark theme header used `/images/ndi-logo-dark.png`. |
| Light logo asset | PASS | Light theme header used `/images/ndi-logo.png`. |
| FOUC prevention script | PASS | `frontend/index.html` applies the stored or preferred theme before paint. |
| Hardcoded colors that break a theme | FIXED | Light-theme muted text and accent labels failed contrast and were corrected. |

## 7. Form testing results

Successful email delivery was **not** claimed. SMTP and `COMPANY_EMAIL` are empty in the local backend environment.

### Contact form

| Check | Status | Notes |
|---|---|---|
| Required fields | PASS | Empty submit showed client validation. API empty payload returned 422. |
| Email validation | PASS | Client and server validation are implemented. |
| Optional phone validation | PASS | Phone is optional; invalid format is rejected. |
| Empty message rejection | PASS | Message is required. |
| Loading state | PASS | Earlier live submit showed `Sending…`. |
| Success state | BLOCKED | A valid payload returned HTTP 503 because email delivery is not configured. |
| Error state | PASS | UI showed the backend 503 message and preserved entered values. |
| Duplicate submission prevention | PASS | Submit handler returns early while status is `submitting`. |
| Backend integration | PASS | Browser and API requests reached `POST /api/v1/contact`. |

### Get a Quote form

| Check | Status | Notes |
|---|---|---|
| Required fields | PASS | Empty API payload returned 422 for the required fields. |
| Service, project type, budget, timeline | PASS | Options are present in the UI. Budget and timeline remain optional. |
| Privacy consent | PASS | Consent is required by client and server validation. |
| Validation | PASS | Client validation and API 422 responses were verified. |
| Backend submission | PASS | Requests reached `POST /api/v1/quote`. |
| Success handling | BLOCKED | Same SMTP configuration gap as contact. |
| Error handling and input preservation | PASS | Earlier live failure preserved entered values. |
| Consent label association | FIXED | Consent checkbox now has an explicit `htmlFor` association. |

### Careers

**BLOCKED.** `/careers` is a placeholder. There is no careers form, resume upload, or recruitment API.

## 8. Backend/API testing results

| Check | Status | Result |
|---|---|---|
| `GET /api/v1/health` | PASS | HTTP 200, `{ "status": "ok" }` |
| Empty contact payload | PASS | HTTP 422 with field errors |
| Empty quote payload | PASS | HTTP 422 with field errors |
| Malformed JSON | PASS | HTTP 400 |
| Honeypot field | PASS | HTTP 422 |
| Valid contact without SMTP | PASS | HTTP 503, no success response |
| Rate limiting | PASS | Eight contact posts returned 503; the ninth and tenth returned 429 |
| CORS allowed origin | PASS | `http://localhost:5173` was allowed |
| CORS disallowed origin | PASS | `http://evil.example` received no allow-origin header |
| Rails tests | PASS | 12 runs, 43 assertions, 0 failures |
| Architecture | PASS | Rails API uses Active Model, not Active Record |

Quote rate limiting was not separately exhausted after the contact rate-limit check. Contact rate limiting was verified live.

## 9. SEO improvements

| Item | Status | Notes |
|---|---|---|
| Unique titles and descriptions | FIXED | Pages now set titles, descriptions, canonical URLs, Open Graph, and Twitter tags. |
| Canonical URLs | PASS | About page canonical resolved to the current origin plus path. |
| `robots.txt` | PASS | Present in `public/` and generated into `dist/`. Incomplete routes are disallowed. |
| `sitemap.xml` | WARNING | Generated for completed public routes. Current preview build uses `http://localhost:4173` because `VITE_SITE_URL` was unset. |
| Indexing rules | PASS | Draft legal pages, placeholders, and 404 use `noindex,follow`. |
| Favicon | PASS | Uses the official logo PNG. |
| One H1 per checked page | PASS | Checked pages exposed a single H1. |
| Structured data | FIXED | Organization and WebSite schema use the company name, URL, logo, and introduction only. BreadcrumbList is added on inner pages. No ratings, address, phone, or awards were invented. |
| BlogPosting schema | WARNING | Not added because blog articles are not published. |
| Production site URL | BLOCKED | `VITE_SITE_URL` must be set to the real domain before the production build. |
| Lighthouse SEO | PASS | Latest homepage run scored 100. |

## 10. Performance improvements

| Item | Status | Notes |
|---|---|---|
| Route-level lazy loading | FIXED | Home remains eager; other pages load through `React.lazy`. |
| Header logo priority | FIXED | Header logo uses eager loading and high fetch priority. |
| Footer logo lazy loading | FIXED | Footer logo uses lazy loading. |
| Technology icons | FIXED | Tech icons use lazy loading and explicit dimensions. |
| Logo file size | WARNING | Official logos remain 2000×2000 PNGs. No image processor was available to generate smaller display copies without changing the official assets. |
| Production JS bundle | WARNING | Main bundle is about 489.85 kB, 157.64 kB gzip. |
| Lighthouse Performance | WARNING | Latest homepage run scored **67**. Target 90+ was not met. Main issues: JavaScript execution, total blocking time, unused JavaScript, and oversized logo delivery. |
| Lighthouse Best Practices | PASS | Latest homepage run scored 100. |

Homepage Lighthouse history on `http://localhost:4173/`:

- First production-preview run: Performance 64, Accessibility 92, Best Practices 100, SEO 92
- After list and link-text fixes: Performance 60, Accessibility 97, Best Practices 100, SEO 100
- Latest run, after contrast and image-loading fixes: Performance 67, Accessibility 100, Best Practices 100, SEO 100

Latest homepage Lighthouse run on `http://localhost:4173/`:

- Performance: 67
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 0.8s
- LCP: 0.8s
- CLS: 0
- TBT: 4,080ms

## 11. Accessibility improvements

| Item | Status | Notes |
|---|---|---|
| Semantic headings | PASS | Checked pages had one H1 and ordered section headings. |
| Form labels | PASS | Contact and quote fields have associated labels. |
| Keyboard skip link | FIXED | Skip link is present and focusable. |
| Focus states | PASS | Global `:focus-visible` outline is defined. |
| Accordion buttons | PASS | FAQ buttons expose expanded/collapsed state. |
| Reduced motion | PASS | With `prefers-reduced-motion: reduce`, the technology marquee animation was `none` and homepage content remained visible. |
| Color contrast | FIXED | Lighthouse previously failed accent labels and muted text on light surfaces. Light-theme readable accent text now uses `#0369a1`, and muted text uses `#5b6778`. Latest Lighthouse contrast audit passed. |
| Lighthouse Accessibility | PASS | Latest homepage run scored 100. Target 95+ was met on that run. |
| Screen reader announcement pass | NOT TESTED | No dedicated screen reader session was run. |

## 12. Security findings

| Item | Status | Notes |
|---|---|---|
| Server-side validation | PASS | Contact and quote models validate required fields, email, phone, and allowed option lists. |
| Input sanitization | PASS | Incoming strings are stripped of tags before validation. |
| Honeypot spam protection | PASS | Filled `website` field is rejected. |
| Rate limiting | PASS | Live contact requests were limited after 8 attempts per minute. |
| CORS | PASS | Only the configured frontend origin is allowed. |
| File uploads | PASS | No upload endpoint exists. Careers upload is not implemented. |
| SQL injection | PASS | No SQL database is used. |
| XSS handling | PASS | API returns JSON; frontend renders text through React. |
| Secrets in Git | PASS | `.env` files and `backend/config/*.key` are gitignored. Local `.env` files exist and were not printed. |
| Hardcoded credentials | PASS | SMTP password and master key are not hardcoded in application source. |
| Debug endpoints | PASS | No extra debug API routes were found. Production config disables local request details. |
| Brakeman | PASS | 0 warnings. |
| bundler-audit | PASS | No vulnerabilities found. |
| Production HTTPS flags | FIXED | `FORCE_SSL` and `ASSUME_SSL` default to true in production and can be overridden by environment variables. |
| Dummy Kamal host | WARNING | `backend/config/deploy.yml` still contains placeholder server values. |
| Successful form delivery | BLOCKED | Email is not configured, so production enquiries cannot be delivered. |

## 13. Build and test results

| Check | Status | Result |
|---|---|---|
| Frontend oxlint | PASS | 0 warnings, 0 errors |
| Frontend TypeScript build | PASS | `tsc -b` completed as part of `npm run build` |
| Frontend production build | PASS | Vite build completed |
| Rails tests | PASS | 12 runs, 43 assertions, 0 failures, 0 errors |
| Brakeman | PASS | 0 warnings |
| bundler-audit | PASS | No vulnerabilities found |
| Browser console errors on checked pages | PASS | No captured errors during the contact-page listener check |
| RuboCop | NOT TESTED | Not run in this final pass |
| npm dependency audit | NOT TESTED | Not run in this final pass |

## 14. Remaining known issues

1. **BLOCKED:** Careers page is unfinished.
2. **BLOCKED:** Seven service detail pages are unfinished placeholders.
3. **BLOCKED:** Privacy Policy and Terms are draft legal pages and remain `noindex`.
4. **BLOCKED:** Public contact details are dummy placeholders.
5. **BLOCKED:** Official social URLs are not configured.
6. **BLOCKED:** SMTP, `COMPANY_EMAIL`, and `MAIL_FROM` are empty, so forms cannot succeed.
7. **BLOCKED:** Production `VITE_SITE_URL` is unset. The current sitemap uses `http://localhost:4173`.
8. **WARNING:** Homepage testimonials are placeholders.
9. **WARNING:** Portfolio items are sample concepts, not completed client work.
10. **WARNING:** Blog routes were removed and now show 404.
11. **WARNING:** Lighthouse Performance is 67, below the 90 target.
12. **WARNING:** Official logo files are still 2000×2000.
13. **WARNING:** Unused leftovers remain: `frontend/src/pages/FoundationHome.tsx` and `frontend/src/components/about/ApproachSection.tsx`.
14. **WARNING:** The Git repository has no commits yet.
15. **FIXED:** `README.md`, `DEPLOYMENT.md`, and this audit report now describe the current website, remaining blockers, and production steps.
16. **NOT TESTED:** Live production domain, HTTPS certificate, and real SMTP delivery.
17. **NOT TESTED:** Physical touch-device cursor behavior and a dedicated screen reader session.

## 15. Production deployment readiness

**BLOCKED.**

The project is ready for continued local review and for deployment preparation, but it is not ready to publish.

Required before launch:

1. Replace dummy contact details with verified official values.
2. Configure SMTP and company inbox settings.
3. Finish or unpublish Careers and the seven placeholder service pages.
4. Replace draft legal copy after review, then allow indexing.
5. Set the real production site URL and rebuild so canonical tags, `robots.txt`, and `sitemap.xml` use that origin.
6. Configure the production CORS origin and HTTPS.
7. Obtain approval before any deploy or DNS change.

Documentation:

- `README.md` describes local setup, routes, API endpoints, and current launch blockers.
- `DEPLOYMENT.md` describes environment setup, build commands, SPA fallback, HTTPS, and post-deployment checks.
- This file records the verified audit results. Do not treat untested or blocked items as complete.
