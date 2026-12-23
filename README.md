# Neuro Dynamic Infotronics

Professional software agency website with a React frontend and a lightweight Rails API. Website content lives in static TypeScript files. Contact and quote submissions are stored in MongoDB Atlas and can also be delivered by email.

## Stack

- Frontend: React 19, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion
- Backend: Ruby on Rails 8 API without Active Record
- Database: MongoDB Atlas using the official MongoDB Ruby driver
- Email: Action Mailer with SMTP environment variables

## Project structure

```text
backend/     Rails API for health, contact, and quote submissions
frontend/    React website
README.md
DEPLOYMENT.md
FINAL_WEBSITE_AUDIT.md
```

## Prerequisites

- Ruby 3.4.13
- Bundler
- Node.js 26+
- npm
- A MongoDB Atlas database named `ndi_website`

## Setup

```bash
cd backend
bundle install
cp .env.example .env

cd ../frontend
npm install
cp .env.example .env
```

Fill in real values before launch. Do not commit `.env` files, `backend/config/master.key`, SMTP passwords, or the MongoDB connection string.

Set these backend variables in `backend/.env`:

- `MONGODB_URI` — Atlas connection string
- `MONGODB_DATABASE` — `ndi_website`

## Run

Start the API:

```bash
cd backend
bin/rails server -p 3000
```

Start the frontend:

```bash
cd frontend
npm run dev
```

- Website: http://localhost:5173
- Production preview: http://localhost:4173 after `npm run build` and `npm run preview`
- API health check: http://localhost:3000/api/v1/health

The Vite dev and preview servers proxy `/api` to `http://localhost:3000`.

## Website routes

Implemented pages:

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

`/privacy` redirects to `/privacy-policy`. Unknown routes show the 404 page.

Placeholder pages, currently marked `noindex`:

- `/careers`
- `/services/software-development`
- `/services/ecommerce-development`
- `/services/mobile-app-development`
- `/services/wordpress-development`
- `/services/ai-automation`
- `/services/digital-marketing`
- `/services/ui-ux-design`

The blog was removed from the website. `/blog` and `/blog/:slug` currently show the 404 page.

## API endpoints

- `GET /api/v1/health`
- `POST /api/v1/contact`
- `POST /api/v1/quote`

Valid contact submissions are stored in the `contacts` collection. Valid quote submissions are stored in the `quote_requests` collection. Each stored document includes `status`, `created_at`, and `updated_at`.

The health endpoint returns HTTP 200 only when MongoDB ping succeeds.

## Checks

Frontend:

```bash
cd frontend
npm run lint
npm run build
```

Backend:

```bash
cd backend
bin/rails test
bundle exec brakeman -q --no-pager
bundle exec bundler-audit check
```

## Environment variables

Frontend:

- `VITE_API_BASE_URL` — API prefix, usually `/api/v1`
- `VITE_SITE_URL` — public site origin used for canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml`

Backend:

- `FRONTEND_ORIGIN`
- `FRONTEND_URL`
- `MONGODB_URI`
- `MONGODB_DATABASE`
- `SECRET_KEY_BASE`
- `COMPANY_EMAIL`
- `COMPANY_PHONE`
- `COMPANY_ADDRESS`
- `COMPANY_WHATSAPP`
- `SMTP_ADDRESS`
- `SMTP_PORT`
- `SMTP_USERNAME`
- `SMTP_PASSWORD`
- `SMTP_DOMAIN`
- `MAIL_FROM`
- `RECRUITMENT_EMAIL`
- `APP_HOST`
- `FORCE_SSL`
- `ASSUME_SSL`

See `backend/.env.example` and `frontend/.env.example` for placeholder values.

## Form storage and email delivery

Valid submissions are saved to MongoDB before any email notification is attempted. If the database write fails, the API returns an error and the website does not report success.

Email delivery still uses Action Mailer. Configure these environment variables if notification emails should be sent:

- `COMPANY_EMAIL`
- `MAIL_FROM`
- `SMTP_ADDRESS`
- `SMTP_PORT`
- `SMTP_USERNAME`
- `SMTP_PASSWORD`
- `SMTP_DOMAIN`

If email delivery is not configured, the submission remains stored and the API can still return success after the database write.

## Brand and content

- Official logo: `frontend/public/images/ndi-logo.png`
- Dark-theme logo: `frontend/public/images/ndi-logo-dark.png`
- Company details: `frontend/src/data/company.ts`
- Do not replace the official logo with a redesigned mark
- Do not invent official contact details, social URLs, testimonials, ratings, or client claims

The current public contact values are development placeholders:

- Email: `hello@example.com`
- Phone / WhatsApp: `+91 00000 00000`
- Address: `123 Example Street, Sample City`

Social URLs are unset, so footer social icons stay hidden.

## Current status

The public website, contact form, and quote form are implemented and locally runnable. Production launch is blocked until official contact details, SMTP configuration, reviewed legal copy, the remaining placeholder pages, and the real production site URL are in place.

See `DEPLOYMENT.md` for environment setup, Render Free settings, and production steps. See `FINAL_WEBSITE_AUDIT.md` for the latest audit results.

## Temporary Render deployment

The intended temporary architecture is:

- Frontend: Render Static Site
- Backend: Render Free Web Service
- Database: MongoDB Atlas

Do not deploy until the repository has been committed and pushed, Atlas network access allows the Render service, and the Render environment variables in `DEPLOYMENT.md` are set. MongoDB credentials must stay on the backend only.
