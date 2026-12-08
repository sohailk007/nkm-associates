# NKM Associates website

Next.js (App Router) and TypeScript site for NKM Associates Ltd.

## Run locally (PowerShell)

```powershell
pnpm install
pnpm dev
```

Then open http://localhost:3000

Production build:

```powershell
pnpm build
pnpm start
```

## Admin and leads dashboard

The admin area is at http://localhost:3000/admin. It lists companies newly registered at Companies House, scores them, and lets you track status and notes.

1. Copy the example settings file:

```powershell
Copy-Item .env.example .env.local
```

2. Open `.env.local` and set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `COMPANIES_HOUSE_API_KEY` and `SESSION_SECRET`. To make a random secret:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

3. Restart `pnpm dev` and sign in at `/admin/login`.

Notes:

- The Companies House key must be a REST API key (not a streaming key) created in the Companies House developer hub.
- Lead status and notes are saved in `data/lead-status.json`. That suits your own machine or a normal Node server. For serverless hosting, replace `src/lib/leadStore.ts` with a database table.
- Scoring rules and the list of local postcode areas are in `src/lib/leads.ts`.
- Companies House gives company names, addresses, SIC codes and director names. It does not give phone numbers or email addresses.

| What | File |
| --- | --- |
| Login and session cookie | `src/lib/auth.ts`, `src/app/api/admin/login/route.ts`, `src/app/api/admin/logout/route.ts` |
| Companies House calls | `src/lib/companiesHouse.ts` |
| Lead scoring and suggested services | `src/lib/leads.ts` |
| Saved status and notes | `src/lib/leadStore.ts` |
| Leads API | `src/app/api/admin/leads/route.ts`, `src/app/api/admin/leads/[number]/route.ts`, `src/app/api/admin/leads/[number]/officers/route.ts` |
| Admin pages | `src/app/admin/login/page.tsx`, `src/app/admin/page.tsx`, `src/app/admin/layout.tsx` |
| Admin components | `src/components/admin/LeadsDashboard.tsx`, `src/components/admin/LoginForm.tsx`, `src/components/admin/LogoutButton.tsx` |

## Where to edit

| What | File |
| --- | --- |
| Phone, email, address, ACCA firm number | `src/lib/site.ts` |
| Services, prices, FAQs, team, key dates | `src/lib/content.ts` |
| Colours, spacing, animation | `src/app/globals.css` (variables at the top) |
| Home page | `src/app/(site)/page.tsx` |
| Services, About, Contact pages | `src/app/(site)/services/page.tsx`, `src/app/(site)/about/page.tsx`, `src/app/(site)/contact/page.tsx` |
| Header, footer, logo | `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/Logo.tsx` |
| Enquiry form and its API | `src/components/EnquiryForm.tsx`, `src/app/api/enquiry/route.ts` |
| Illustrations | `public/images/` |

## Before going live

1. Replace every value in square brackets (search the project for `[`).
2. Connect the enquiry API to email or a database. Right now `src/app/api/enquiry/route.ts` only validates the form and writes it to the server log.
3. Confirm the firm may use the title "Chartered Certified Accountants" and add the ACCA firm number.
4. Add real privacy, cookie, terms and complaints pages and point the footer links at them.
5. Replace the illustrations with real photos if you have them.
