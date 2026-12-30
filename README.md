# Online Store — Next.js and Strapi

An e-commerce project with a **Next.js** frontend and a **Strapi** CMS/API, organized as an npm workspaces monorepo.

> **Development status:** The homepage and Strapi integration are working. Product listing and product detail pages are still in progress.

## Technologies

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- **Backend:** Strapi 5, SQLite by default
- **Content types:** Categories, products, homepage, authors, and articles

## Project structure

```text
.
├── backend-strapi/   # Strapi API and admin panel
├── web-nextjs/       # Next.js storefront
└── package.json      # Monorepo scripts
```

## Requirements

- Node.js 22 or later
- npm

## Installation

From the repository root:

```bash
npm install
```

## Environment variables

Create `backend-strapi/.env` and configure the Strapi server and secrets:

```env
HOST=0.0.0.0
PORT=1337
APP_KEYS=...
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
ENCRYPTION_KEY=...
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

Create `web-nextjs/.env`:

```env
STRAPI_URL=http://localhost:1337
STRAPI_TOKEN=<your Strapi API token>
```

## Run locally

Start the backend and frontend in separate terminals from the repository root:

```bash
npm run back
npm run front
```

- Storefront: http://localhost:3000
- Strapi API and admin: http://localhost:1337
- Admin panel: http://localhost:1337/admin

On first launch, create a Strapi administrator account and generate an API token with read permissions for the content types consumed by the frontend.

## Available scripts

| Command | Description |
|---|---|
| `npm run back` | Start Strapi in development mode |
| `npm run front` | Start Next.js in development mode |

The `web-nextjs` workspace also provides `npm run build`, `npm run start`, and `npm run lint`.