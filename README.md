<div align="center">

# Adib Carpet — Carpet Care Website

### A Persian-language service website built with Next.js, TypeScript, Prisma and MySQL

A full-stack web project combining a public-facing business website, database-backed content models, and authentication-protected administration routes.

[**Source Code**](https://github.com/arazshamsaddinlouy/adib-carpet) · [**Developer Portfolio**](https://arazshams.vercel.app) · [**LinkedIn**](https://www.linkedin.com/in/araz-shams/)

</div>

---

## Overview

This repository contains a Next.js application for a carpet-cleaning and carpet-care service business. It brings together service information, pricing, branches, articles, and customer contact flows in a Persian-language interface.

The project is an example of combining **frontend UI development** with **authentication, database modeling, and deployment configuration** in one TypeScript codebase.

> **Project naming:** The GitHub repository is called `adib-carpet`. Some application metadata and PM2 configuration in the current source still refer to **Rozhin Carpet** (`قالی‌شویی روژین`). These historical brand references should be reviewed before using the project for a different business.

## Application areas

The repository includes code for the following areas:

- **Service presentation:** public-facing information about carpet-care services and business features.
- **Pricing and service locations:** sections for pricing, branches, and business contact details.
- **Articles and galleries:** content-oriented sections and Prisma models for articles and image galleries.
- **Customer contact workflows:** contact-related UI and data models for contacts and service orders.
- **Admin access:** NextAuth middleware covering `/admin` and selected management routes for orders, articles, galleries, and users.
- **Site settings:** database models for business contact details, working hours, and related information.

Some routes and integrations may require an existing local database and configuration to run. This repository is presented as a code sample rather than a hosted public demo.

## Tech stack

| Area | Technology |
| --- | --- |
| **Framework** | Next.js 14 (App Router), React 18 |
| **Language** | TypeScript |
| **Styling and UI** | SCSS, Ant Design 5, Bootstrap 5, Font Awesome |
| **Application state** | Redux Toolkit / React Redux, SWR |
| **Forms and validation** | React Hook Form, Yup |
| **Authentication** | NextAuth.js |
| **Data layer** | Prisma ORM, MySQL |
| **Operations** | PM2, environment-based deployment scripts |

These versions and packages reflect the repository's `package.json` and may differ from current upstream releases.

## Project structure

```text
adib-carpet/
├── app/                     # App Router pages, UI components, styling, and handlers
│   ├── components/          # Reusable UI and homepage sections
│   └── page.tsx             # Main service landing page
├── prisma/
│   └── schema.prisma        # MySQL-backed application models
├── public/                  # Static images and other public assets
├── middleware.ts            # NextAuth route protection
├── ecosystem.config.js      # PM2 cluster-mode configuration
├── next.config.js           # Next.js configuration
├── .env.example             # Safe placeholders for local setup
└── package.json
```

The homepage composes individual sections for its header, services, business features, pricing, branches, articles, and gallery. Prisma defines models for users/sessions alongside articles, galleries, orders, prices, contacts, and settings.

## Run locally

### Requirements

- Node.js and npm (a compatible maintained Node.js LTS release is recommended)
- A local or otherwise authorized MySQL instance
- Your own development-only credentials and application secrets

### 1. Install dependencies

```bash
npm ci
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with **your own** values. The sample intentionally contains no working database credentials or secrets.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | MySQL connection string used by Prisma |
| `NEXTAUTH_URL` | Base URL used by NextAuth |
| `NEXTAUTH_SECRET` | Secret generated for local authentication sessions |
| `BASE_URL` | Application base address (used by the original project) |
| `BASE_API_URL` | Application API address |
| `NEXT_PUBLIC_BASE_URL` | Public base URL exposed to browser code |
| `NEXT_PUBLIC_IMAGE` | Public image URL/base path |

**Important:** Never commit `.env`, database passwords, authentication secrets, or production credentials. `NEXT_PUBLIC_*` variables are visible in the browser and must not contain secrets.

### 3. Initialize Prisma for a fresh development database

```bash
npx prisma generate
```

For a **new, empty local database only**, review `prisma/schema.prisma` before applying its schema. For example:

```bash
npx prisma db push
```

Do not use `db push` on a populated or production database without checking its impact and migration strategy.

### 4. Start development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin functionality depends on valid authentication and any required seed data or integrations.

## Scripts

```bash
npm run dev       # Local development
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Next.js ESLint integration
```

Additional PM2 commands exist in `package.json`:

```bash
npm run deploy:local
npm run deploy:dev
npm run deploy:prod
```

These deployment commands expect a configured server, environment, dependencies and PM2; they are **not** required for local evaluation. Review `ecosystem.config.js` before deployment.

## Architecture notes

- The **Next.js App Router** renders a homepage assembled from smaller presentation components.
- **NextAuth middleware** protects selected administration paths.
- **Prisma** centralizes the database schema for content, customer requests and authentication entities.
- **Redux Toolkit and SWR** are included for frontend state/data handling.
- The repository separates browser-facing public content from protected administrative areas and server/database concerns.

## Security and maintenance

This is an older project built on Next.js 14; dependencies should be reviewed and updated before public deployment. Run `npm audit` and test compatibility before upgrading packages.

- Environment files are intentionally excluded from version control; `.env.example` contains placeholders only.
- Credentials that were previously committed must be **rotated or revoked**. Deleting them from the latest commit does not remove them from Git history.
- Review any historical Git commits for accidentally published secrets before republishing, forking, or deploying this project.
- Only use test data or data you are authorized to process.

## Author

**Araz Shamsaddinlouy** — Senior Frontend Engineer

[Portfolio](https://arazshams.vercel.app) · [GitHub](https://github.com/arazshamsaddinlouy) · [LinkedIn](https://www.linkedin.com/in/araz-shams/)
