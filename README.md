# HopeHands Foundation — Angular Website

A modern, responsive, frontend-only website for HopeHands Foundation, built from the supplied project documentation.

## Included

- Angular 22 standalone application with routing
- Home, About, Our Work, Stories, Donate, Transparency, Volunteer, Contact, Privacy and Terms pages
- Mobile-first white, deep-blue and green visual system
- Original optimized hero artwork
- UPI amount selection, QR generation and UPI deep-link support
- Manual donation-verification acknowledgement
- Email-based donation, volunteer and contact workflows
- Vercel single-page-app routing configuration
- No backend, database, admin dashboard or automatic payment verification

## Important setup before launch

Open `src/app/config/foundation.config.ts` and replace every placeholder with verified official information:

```ts
export const FOUNDATION_CONFIG = {
  name: 'HopeHands Foundation',
  tagline: 'Your Help. Their Hope. Our Responsibility.',
  upiId: 'replace-with-official-upi@bank',
  email: 'hello@example.org',
  phone: '+91 00000 00000',
  address: 'Official foundation address to be added',
  demoMode: true,
};
```

After replacing the details, set `demoMode` to `false`. This removes the setup notices and enables the mobile UPI payment link.

Also obtain appropriate review for the draft Privacy Policy and Terms & Conditions before public launch. Publish registration, tax or donation-benefit claims only after the applicable approvals are confirmed.

## Run locally

Requirements:

- Node.js 22.13 or newer
- npm

```bash
npm install
npm start
```

Open the local URL shown by Angular CLI.

## Production build

```bash
npm run build:angular
```

The static browser build is written to:

```text
dist/angular/browser
```

## Deploy to Vercel

The included `vercel.json` contains the Angular build command, output directory and SPA route rewrite.

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Keep the detected build settings or use:
   - Build command: `npm run build:angular`
   - Output directory: `dist/angular/browser`
4. Deploy and verify every route directly in desktop and mobile layouts.

No environment variables are required for the current static release.

## Donation workflow

1. A visitor selects a suggested or custom amount.
2. The website generates a UPI QR and mobile UPI link.
3. The visitor pays in their UPI application.
4. The visitor enters the UTR, amount, date and purpose.
5. The website opens an email draft for manual review.

The site does not store the form data or verify payments automatically. A submitted UTR or screenshot must not be treated as proof of payment until manually verified.

## Future expansion

The configuration, models and service folders are ready for a later ASP.NET Core API and SQL Server integration. A future phase can add admin login, secure records, automated payment confirmation, project management, receipts and transparency dashboards.
