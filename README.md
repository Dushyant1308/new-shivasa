# Shivasa Enterprise website

Next.js (App Router) + Tailwind CSS build of the "Website Design" PDF.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

- `src/lib/data.ts` – all site copy: contact details, industries, clients, services, compliance acts
- `src/app/*/page.tsx` – pages: `/`, `/about`, `/services`, `/jobs`, `/contact`
- `src/components/` – header, footer, client carousel, services menu, contact form, shared UI
- `public/images/` – photos, logos and industry icons cut from the design PDF

## To do

- Contact form: `src/app/contact/actions.ts` validates and logs enquiries; connect it to email/CRM to actually receive them.
- Jobs: add openings to the `jobs` array in `src/app/jobs/page.tsx` (the design left this page empty).
- Images were extracted from the PDF render; swap in original high-resolution files when available.
