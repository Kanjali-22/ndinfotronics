# Neuro Dynamic Infotronics – Deployment Guide

This document describes how to build and deploy the NDI website. It does not deploy the site, change DNS, or publish credentials.

The project has two applications:

- `frontend/`: React, TypeScript, Vite, and Tailwind CSS
- `backend/`: Ruby on Rails 8 API without Active Record

Website content is static. Contact and quote submissions are stored in MongoDB Atlas. Email notification is optional and uses SMTP when configured. The API does not use Active Record, PostgreSQL, or SQLite.

Production launch is currently blocked. See `FINAL_WEBSITE_AUDIT.md` for the remaining blockers.

## 1. Prerequisites

- Ruby 3.4.13
- Bundler
- Node.js 26 or later
- npm
- A host that can serve the Vite production build and run the Rails API
- SMTP credentials from the chosen email provider
- A MongoDB Atlas cluster and database named `ndi_website`
- A production domain and HTTPS certificate

Official company contact details, social URLs, and legal copy must be confirmed before launch. Do not invent values.

## 2. Environment variable setup

Copy the example files and fill in real values. Never commit `.env` files, `backend/config/master.key`, or SMTP passwords.

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Frontend variables are compiled into the production build. Changing them later requires a rebuild.

### Frontend

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | API prefix used by the browser. Use `/api/v1` locally with the Vite proxy. On Render, set the full backend URL, for example `https://ndi-api.onrender.com/api/v1`. |
| `VITE_SITE_URL` | Public site origin used for canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml`. Replace `https://www.example.com` with the real production origin before the production build. |

### Backend

| Variable | Purpose |
|---|---|
| `FRONTEND_ORIGIN` | Exact browser origin allowed by CORS, for example `https://ndi-frontend.onrender.com`. |
| `FRONTEND_URL` | Optional alias for `FRONTEND_ORIGIN`. Use the same frontend origin if this variable is set. |
| `MONGODB_URI` | MongoDB Atlas connection string. Keep this secret off Git and out of the frontend. |
| `MONGODB_DATABASE` | Database name. Use `ndi_website`. |
| `COMPANY_EMAIL` | Inbox that receives contact and quote submissions. |
| `COMPANY_PHONE` | Optional public phone value for server-side configuration. |
| `COMPANY_ADDRESS` | Optional public address value for server-side configuration. |
| `COMPANY_WHATSAPP` | Optional public WhatsApp value for server-side configuration. |
| `SMTP_ADDRESS` | SMTP host. |
| `SMTP_PORT` | SMTP port, typically `587`. |
| `SMTP_USERNAME` | SMTP username. |
| `SMTP_PASSWORD` | SMTP password. |
| `SMTP_DOMAIN` | SMTP domain. |
| `MAIL_FROM` | From address used by Action Mailer. |
| `RECRUITMENT_EMAIL` | Reserved for a future careers form. Leave blank until careers is implemented. |
| `APP_HOST` | Host used in mailer URLs. |
| `FORCE_SSL` | Defaults to `true` in production. Set `false` only for a local production boot on HTTP. |
| `ASSUME_SSL` | Defaults to `true` in production when TLS is terminated by a proxy. |
| `RAILS_MASTER_KEY` | Not required for this API unless `backend/config/credentials.yml.enc` is deployed. Keep any master key off Git. |
| `RAILS_ENV` | Set to `production` on the server. |
| `SECRET_KEY_BASE` | Required in production when encrypted credentials are not deployed. Generate with `bin/rails secret`. |

If `MONGODB_URI` is missing or Atlas is unreachable, form writes fail and the health endpoint returns HTTP 503.

If `COMPANY_EMAIL`, `MAIL_FROM`, or `SMTP_ADDRESS` is missing, submissions can still be stored. Email notification is skipped until SMTP is configured.

Public website contact details currently come from `frontend/src/data/company.ts`. Those values are development placeholders and must be replaced with verified official details before launch.

## 3. Frontend build commands

```bash
cd frontend
npm install
npm run lint
npm run build
```

`npm run build` runs the TypeScript project build and then `vite build`. The production files are written to `frontend/dist`.

The build also writes:

- `frontend/dist/robots.txt`
- `frontend/dist/sitemap.xml`
- `frontend/dist/.htaccess` for Apache SPA fallback

Set `VITE_SITE_URL` before building. If it is unset, the generated sitemap and robots sitemap URL fall back to `http://localhost:4173`.

The current sitemap includes only completed public routes:

- `/`
- `/about`
- `/services`
- `/services/web-development`
- `/portfolio`
- `/process`
- `/contact`
- `/get-a-quote`
- `/privacy-policy`
- `/terms`

Placeholder routes are disallowed in `robots.txt` until those pages are completed.

To inspect the production build locally:

```bash
cd frontend
npm run preview -- --host 0.0.0.0 --port 4173
```

The Vite development and preview servers proxy `/api` to `http://localhost:3000`. That proxy is local only. A Render Static Site build does not use it.

## 4. Backend setup

```bash
cd backend
bundle install
```

This API uses the official MongoDB Ruby driver. Do not add Active Record, PostgreSQL, or SQLite unless the architecture is intentionally changed. Do not run destructive database commands, drop collections, or delete existing Atlas data.

Start the API in development:

```bash
cd backend
bin/rails server -p 3000
```

Health check:

```bash
curl http://localhost:3000/api/v1/health
```

Available endpoints:

- `GET /api/v1/health`
- `POST /api/v1/contact`
- `POST /api/v1/quote`

The form endpoints validate input, reject honeypot spam, and rate-limit repeated submissions. Valid contact submissions are stored in `contacts`. Valid quote submissions are stored in `quote_requests`. Documents include `status`, `created_at`, and `updated_at`.

Run backend checks:

```bash
cd backend
bin/rails test
bundle exec brakeman -q --no-pager
bundle exec bundler-audit check
```

## 5. Production deployment steps

1. Confirm official company email, phone, WhatsApp, address, and social URLs.
2. Update `frontend/src/data/company.ts` with those verified values.
3. Replace draft privacy and terms copy after legal review.
4. Complete or unpublish placeholder pages: `/careers` and the unfinished service detail routes.
5. Set production environment variables on the server, including `MONGODB_URI` and `MONGODB_DATABASE=ndi_website`. Do not copy local dummy values.
6. Build the frontend with the real `VITE_SITE_URL`.
7. Serve `frontend/dist` as a static site, or place it behind the same reverse proxy as the API.
8. Run the Rails API with `RAILS_ENV=production`.
9. Proxy `/api` to the Rails process. Keep `VITE_API_BASE_URL=/api/v1` when that proxy is in place.
10. Configure the static host so unknown paths return `index.html`. Apache can use the included `.htaccess`. Nginx can use `try_files $uri $uri/ /index.html;`.
11. Confirm SMTP delivery with a real contact submission after launch approval.

Do not deploy, change DNS, or publish credentials without explicit approval.

Kamal configuration in `backend/config/deploy.yml` still contains placeholder host values. Replace those values before any Kamal deploy.

## 5a. Temporary Render Free deployment

This section prepares a temporary Render deployment. It does not create services or publish the site.

Architecture:

1. `frontend/` as a Render Static Site
2. `backend/` as a Render Free Web Service
3. MongoDB Atlas as the external database

Do not add Render Postgres, SQLite, or Active Record.

### Git requirement

Render deploys from GitHub. The current local repository still needs an approved commit and push to `https://github.com/Kanjali-22/ndinfotronics` before Render can build either service.

### Backend Web Service

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Runtime | Ruby |
| Instance type | Free |
| Build Command | `bash bin/render-build.sh` |
| Start Command | `bundle exec puma -C config/puma.rb` |
| Health Check Path | `/api/v1/health` |

Puma binds to `0.0.0.0` and Render's `PORT`.

Backend environment variables:

| Variable | Value |
|---|---|
| `RAILS_ENV` | `production` |
| `MONGODB_URI` | Atlas connection string. Keep the password URL-encoded and the value single-quoted if it contains `$`. |
| `MONGODB_DATABASE` | `ndi_website` |
| `SECRET_KEY_BASE` | Generate locally with `bin/rails secret`. |
| `FRONTEND_ORIGIN` | Exact frontend origin, for example `https://ndi-frontend.onrender.com` |
| `FRONTEND_URL` | Same value as `FRONTEND_ORIGIN`, if used |
| `APP_HOST` | Backend hostname only, for example `ndi-api.onrender.com` |
| `FORCE_SSL` | `true` |
| `ASSUME_SSL` | `true` |
| `WEB_CONCURRENCY` | `0` |
| `RAILS_MASTER_KEY` | Leave unset unless encrypted credentials are deployed |

SMTP variables remain optional. Form submissions can still be stored when email is not configured.

### Frontend Static Site

| Setting | Value |
|---|---|
| Root Directory | `frontend` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Frontend environment variables:

| Variable | Value |
|---|---|
| `NODE_VERSION` | `26` |
| `VITE_API_BASE_URL` | `https://<backend-service>.onrender.com/api/v1` |
| `VITE_SITE_URL` | `https://<frontend-service>.onrender.com` |

Add this rewrite rule so React Router refreshes work:

| Source | Destination | Action |
|---|---|---|
| `/*` | `/index.html` | Rewrite |

`render.yaml` contains the same service settings for a later Blueprint deploy.

### Atlas network access

Render Free web services do not use a fixed outbound IP. For a temporary deployment, Atlas must allow the Render service to connect. Confirm the Atlas IP access list before the first backend deploy. Do not print the connection string.

### Suggested first-deploy order

1. Commit and push only after explicit approval.
2. Create the backend Web Service and set the backend environment variables.
3. Copy the backend `onrender.com` URL.
4. Create the frontend Static Site with `VITE_API_BASE_URL` pointing at that backend URL plus `/api/v1`.
5. Copy the frontend `onrender.com` URL.
6. Set `FRONTEND_ORIGIN` and `FRONTEND_URL` on the backend to the frontend origin, then redeploy the backend.
7. Confirm `/api/v1/health`, direct refreshes of `/contact` and `/get-a-quote`, and one test form submission.

A Blueprint can also create both services from `render.yaml` after the repository is on GitHub.

## 6. Domain and HTTPS configuration

- Point the production domain at the chosen host only after approval.
- Terminate HTTPS at the host, load balancer, or reverse proxy.
- Keep `FORCE_SSL=true` and `ASSUME_SSL=true` in production unless the local production boot must stay on HTTP.
- Set `FRONTEND_ORIGIN` to the exact HTTPS site origin.
- Set `VITE_SITE_URL` to the same public origin, then rebuild the frontend.
- Set `APP_HOST` to the production host used in mailer URLs.
- After DNS is live, confirm that `https://<production-domain>/robots.txt` and `https://<production-domain>/sitemap.xml` use the production origin.

## 7. Post-deployment verification

Check these items on the live origin:

- `/`, `/about`, `/services`, `/services/web-development`, `/portfolio`, `/process`, `/contact`, `/get-a-quote`, `/privacy-policy`, and `/terms` load and can be refreshed directly.
- Unknown routes show the 404 page.
- Nested routes return the SPA shell instead of a host 404.
- Theme switching persists after reload.
- Contact and quote forms show validation errors for empty submissions.
- A valid form submission succeeds only after the API returns a success response.
- Valid contact and quote submissions appear in the Atlas `contacts` and `quote_requests` collections.
- `GET /api/v1/health` returns `{ "status": "ok" }` and `"mongodb": "connected"` when Atlas ping succeeds.
- CORS allows only the production frontend origin.
- `robots.txt` and `sitemap.xml` use the production domain.
- Placeholder routes remain `noindex` until those pages are completed.
- Browser console shows no unexpected errors.

## 8. Troubleshooting guidance

| Symptom | Likely cause | What to check |
|---|---|---|
| Nested route refresh returns a host 404 | SPA fallback is missing | Confirm the Render rewrite `/*` to `/index.html`, `.htaccess`, or the Nginx `try_files` rule. |
| Forms fail with a network error | API is down or the frontend is calling the wrong API origin | Check the Rails process and `VITE_API_BASE_URL`. On Render this must be the full backend URL. |
| Forms return 503 with a save error | MongoDB is missing or unreachable | Confirm `MONGODB_URI`, Atlas network access, and database name `ndi_website`. |
| Health endpoint returns 503 | MongoDB ping failed | Check Atlas connectivity from the API host. Do not print the connection string. |
| Forms succeed but no email arrives | SMTP is not configured | Set `COMPANY_EMAIL`, `MAIL_FROM`, and `SMTP_ADDRESS` if notification email is required. |
| Forms return 502 | SMTP delivery failed | Check SMTP host, port, username, password, and provider logs. |
| Forms return 429 | Rate limit reached | Wait one minute and retry. The API allows 8 submissions per minute. |
| Browser CORS error | Origin mismatch | Set `FRONTEND_ORIGIN` to the exact site origin, including scheme. |
| Canonical URLs or sitemap use localhost | `VITE_SITE_URL` was unset at build time | Set the production origin and rebuild. |
| Theme flashes the wrong colors | Stored theme was not applied before paint | Confirm the inline theme script is still present in `frontend/index.html`. |
| Rails will not boot in production | Missing `SECRET_KEY_BASE` | Set `SECRET_KEY_BASE` on the host. Provide `RAILS_MASTER_KEY` only if encrypted credentials are deployed. Do not commit `config/master.key`. |
| HTTP works but HTTPS redirects loop | Proxy SSL headers | Keep `ASSUME_SSL=true` when TLS is terminated in front of Rails. |

Local development URLs:

- Website: `http://localhost:5173`
- Production preview: `http://localhost:4173`
- API: `http://localhost:3000`
