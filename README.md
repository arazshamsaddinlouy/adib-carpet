<div align="center">

# Adib Carpet — Carpet Care Website

### Full-stack Next.js website for a Persian carpet-cleaning business

A real client project developed for **Adib Carpet Cleaning (قالی‌شویی ادیب)**. I built the customer-facing frontend **and** the backend application services using Next.js and TypeScript, with Prisma and MySQL for the data layer.

[**Source Code**](https://github.com/arazshamsaddinlouy/adib-carpet) · [**Developer Portfolio**](https://arazshams.vercel.app) · [**LinkedIn**](https://www.linkedin.com/in/araz-shams/)

</div>

---

## Overview

**Adib Carpet Cleaning** is a Persian-language business website designed to help customers learn about the company, discover its branches, browse company news and other informational content, and find contact details. The application also contains code for content and service management.

This was an **end-to-end web development engagement**: I handled the UI and frontend application structure as well as the server-side services and data integration, rather than working only on page styling.

> **Naming note:** The repository is named `adib-carpet` for the Adib project. Some legacy metadata and PM2 settings in the available source still mention **Rozhin Carpet** (`قالی‌شویی روژین`). These references have been left as historical implementation details, not presented as a separate client project.

## What the website includes

- **Service information:** a Persian-language presentation of the carpet-cleaning business and its services.
- **Branches and locations:** information for visitors looking for the company's service branches.
- **News and articles:** content sections for company updates, carpet-care information, and related articles.
- **Contact us:** contact details and ways for customers to reach the business.
- **Additional business content:** pricing, image galleries, and informational sections represented in the application.
- **Management infrastructure:** database models and protected admin routes for content, customer/order records, and site configuration.

> The public-facing sections above describe the client website. The management functionality is described from the codebase; running every administrative feature may require an existing database, configuration, and test data.

## My role and engineering contributions

**Full-Stack Next.js Developer — frontend and backend services**

I was responsible for the implementation of the website across both sides of the application:

- Designed and developed the public-facing **React/Next.js frontend**, with reusable components and Persian-language layouts.
- Implemented **server-side application services** in the Next.js codebase to support the website and its data-driven functionality.
- Connected the application to **MySQL through Prisma ORM**, working with models for content, business information, and other application records.
- Integrated the branches, news/articles, contact, and other informational sections into the website experience.
- Worked with authentication and protected administration routes using the project's NextAuth-based setup.
- Structured the project for deployment using environment configuration and PM2 scripts.

The project demonstrates ownership of a business website from **UI implementation through data-backed application services**, not just frontend markup.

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

The homepage composes sections for the header, services, company information, pricing, branches, articles/news, and gallery. Prisma models cover users/sessions and application entities such as articles, galleries, orders, prices, contacts, and settings.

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

- The **Next.js App Router** provides the website UI and organizes page-level functionality.
- **Server-side services** live alongside frontend code in the Next.js application, supporting data-backed business features.
- **NextAuth middleware** protects selected administration paths.
- **Prisma** centralizes the database schema for site content, customer-related records and authentication entities.
- **Redux Toolkit and SWR** are included for frontend state/data handling.
- Public-facing content is separated from protected administration and server/database concerns.

## Security and maintenance

This is an older project built on Next.js 14; dependencies should be reviewed and updated before public deployment. Run `npm audit` and test compatibility before upgrading packages.

- Environment files are intentionally excluded from version control; `.env.example` contains placeholders only.
- Credentials that were previously committed must be **rotated or revoked**. Deleting them from the latest commit does not remove them from Git history.
- Review any historical Git commits for accidentally published secrets before republishing, forking, or deploying this project.
- Only use test data or data you are authorized to process.

## Author

**Araz Shamsaddinlouy** — Senior Frontend Engineer / Full-Stack Next.js Developer on this project

[Portfolio](https://arazshams.vercel.app) · [GitHub](https://github.com/arazshamsaddinlouy) · [LinkedIn](https://www.linkedin.com/in/araz-shams/)
