# API Directory

A production-grade, dark-themed web app for discovering free public APIs. Built with Next.js 14 App Router, TypeScript, and Tailwind CSS.

## Features

- **Instant search** — filter by name or description in real time
- **Category chips** — browse by Weather, Finance, AI/ML, Sports, Maps, Entertainment, and more
- **Auth filter** — toggle to show only "No Auth Required" APIs
- **30 curated APIs** across 13 categories
- **Detail pages** — full metadata view for each API at `/api-detail/[id]`
- **Submit form** — `/submit` page + quick-access modal for community submissions
- **Dark terminal aesthetic** — VS Code meets Linear

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- Static JSON data source (`data/apis.json`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import the repo in Vercel — it auto-detects Next.js
3. Click Deploy

No environment variables required.

## Project Structure

```
/app
  layout.tsx              Root layout with fonts & metadata
  page.tsx                Homepage (server component → passes data to HomeClient)
  globals.css             Tailwind base + custom scrollbar styles
  /submit/page.tsx        Submit an API form page
  /api-detail/[id]/page.tsx  API detail page with full metadata
/components
  HomeClient.tsx          Interactive client component (search/filter state)
  ApiCard.tsx             Card component for each API
  SearchBar.tsx           Controlled search input
  CategoryFilter.tsx      Scrollable category chip row
  AuthBadge.tsx           Color-coded auth type badge
  SubmitModal.tsx         Modal overlay for submitting APIs
/data
  apis.json               30 curated free APIs
/lib
  filterApis.ts           Pure filter + category utility functions
/types
  api.ts                  TypeScript interface definitions
```

## Adding More APIs

Edit `data/apis.json` following the schema:

```json
{
  "id": "unique-kebab-case-id",
  "name": "API Display Name",
  "description": "One or two sentence description.",
  "category": "Weather",
  "auth": "None | API Key | OAuth",
  "hasFreeTier": true,
  "url": "https://docs.example.com",
  "cors": true
}
```
