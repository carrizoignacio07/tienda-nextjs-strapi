# Tienda Next.js + Strapi

Proyecto de tienda online con un frontend en **Next.js** y un CMS/API en **Strapi**. Está organizado como un monorepo con npm workspaces.

> ⚠️ Proyecto en desarrollo: la home y la integración con Strapi ya funcionan; las páginas de listado y detalle de productos están en progreso.

## Tecnologías

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- **Backend:** Strapi 5, SQLite (por defecto)
- **Contenido:** categorías, productos, home, autores y artículos

## Estructura

```
.
├── backend-strapi/   # API y panel de administración (Strapi)
├── web-nextjs/       # Tienda (Next.js)
└── package.json      # Scripts del monorepo
```

### Frontend (`web-nextjs`)

- `app/page.tsx`: home con hero y categorías
- `app/products/`: listado y detalle de productos (en progreso)
- `app/lib/`: funciones que consultan la API de Strapi
- `app/components/`: componentes reutilizables (`Hero`, `Categories`, `ProductCard`)
- `types/`: tipos de TypeScript

### Backend (`backend-strapi`)

- `src/api/`: content types (`product`, `product-category`, `home`, `category`, `article`, `author`, `about`, `global`)
- `config/`: configuración de servidor, base de datos, middlewares y plugins
- `scripts/seed.js`: datos de ejemplo

## Requisitos

- Node.js 22 o superior (según `backend-strapi/package.json`)
- npm

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

## Variables de entorno

### `backend-strapi/.env`

```env
HOST=0.0.0.0
PORT=1337

APP_KEYS=...
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
ENCRYPTION_KEY=...

# Base de datos (SQLite por defecto)
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

### `web-nextjs/.env`

```env
STRAPI_URL=http://localhost:1337
STRAPI_TOKEN=<token de API de Strapi>
```

## Cómo ejecutar

En dos terminales, desde la raíz:

```bash
# Backend (Strapi)
npm run back

# Frontend (Next.js)
npm run front
```

- Frontend: http://localhost:3000
- Strapi (API y admin): http://localhost:1337
- Panel de administración: http://localhost:1337/admin

La primera vez que se inicia Strapi hay que crear un usuario administrador y generar un **API token** con permisos de lectura sobre los content types que consume el frontend.

## Scripts disponibles

| Comando         | Descripción                                  |
| --------------- | -------------------------------------------- |
| `npm run back`  | Inicia Strapi en modo desarrollo             |
| `npm run front` | Inicia Next.js en modo desarrollo            |

Dentro de `web-nextjs` también están disponibles `npm run build`, `npm run start` y `npm run lint`.
