# FlyAlways — CRM + API

Monorepo con el **backend** (NestJS + Prisma + Postgres, JWT) y el **CRM** (panel de
administración en Next.js). Gestionado con **npm workspaces**.

```
apps/
  api/        NestJS + Prisma (Postgres). Puerto 4000, prefijo /api.
  crm/        Panel Next.js. Puerto 3001 (dev).
packages/
  types/      Tipos TypeScript compartidos (@vialta/types).
  ui/         Componentes UI compartidos (@vialta/ui).
```

## Requisitos

- Node.js >= 20
- PostgreSQL (para el API en modo real)

## Puesta en marcha

```bash
# 1. Instalar dependencias (raíz del monorepo)
npm install

# 2. Configurar variables de entorno
cp apps/api/.env.example apps/api/.env          # DATABASE_URL, JWT, CORS…
cp apps/crm/.env.example apps/crm/.env.local    # mock | api

# 3. Preparar la base de datos (solo API en modo real)
npm run prisma:generate --workspace api
npm run prisma:migrate  --workspace api
npm run db:seed         --workspace api

# 4. Levantar en desarrollo
npm run dev:api    # NestJS en http://localhost:4000/api
npm run dev:crm    # CRM en    http://localhost:3001
```

## Modos del CRM

- `NEXT_PUBLIC_DATA_SOURCE=mock` — todo en memoria, sin backend (ideal para demo/UI).
- `NEXT_PUBLIC_DATA_SOURCE=api`  — usa el backend NestJS contra Postgres.

## Scripts útiles (raíz)

| Script | Descripción |
|---|---|
| `npm run dev:api`   | API NestJS en modo watch |
| `npm run dev:crm`   | CRM Next.js en dev |
| `npm run build`     | Build de todos los workspaces |
| `npm run typecheck` | Typecheck de todos los workspaces |
| `npm run lint`      | Lint de todos los workspaces |
