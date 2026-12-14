# Multi-Tenant E-Commerce Platform

## Project Overview
A single Next.js application serving multiple e-commerce websites dynamically based on domain name. Each domain gets its own theme, branding, product catalog, and storefront - managed from one admin dashboard and one PostgreSQL database.

## Architecture Pattern: Feature-Based + Repository/Service

### Separation of Concerns
```
API Route (app/api/) → Service (business logic) → Repository (DB queries)
     ↑                      ↑                          ↑
  Thin handler          Orchestrates              Only place that
  validates input,      business rules,           runs Drizzle
  calls service,        calls repository          queries
  returns response
```

- **API Routes:** Thin handlers - validate input with Zod, call service, return response. NO business logic here.
- **Services:** Business logic layer - orchestrates operations, calls repositories. Never runs Drizzle queries directly.
- **Repositories:** Data access layer - the ONLY place that runs Drizzle queries (`db.select/insert/update/delete`). Returns plain objects mapped to `I*` interfaces.
- **Schemas (Zod):** Input validation schemas for API requests.
- **Drizzle table schemas:** Defined under `src/db/schema/*.ts` (one file per domain). No business logic. `src/db/schema/index.ts` re-exports all tables.

## Data Layer
Feature code lives in `src/features/<feature>/` (`repository.ts`, `service.ts`, `schemas.ts`, `types.ts`, `components/`). Tables are NOT per-feature: all Drizzle table schemas live in `src/db/schema/*.ts` (one file per domain, re-exported from `index.ts`); migrations in `src/db/migrations/`. Any `model.ts` file is legacy. Repositories map Drizzle rows → `I*` interfaces, and `_id` in an interface maps to the row's `id` column.

## Critical Architecture Rules

### 1. Every query MUST include storeId
Never query products, orders, users, categories, carts, or reviews without filtering by `storeId`. This is the data isolation mechanism.
```typescript
// CORRECT - in repository
const rows = await db.select().from(products)
  .where(and(eq(products.storeId, storeId), eq(products.isActive, true)));

// WRONG - leaks data across stores
const rows = await db.select().from(products).where(eq(products.isActive, true));
```

### 2. Feature modules are self-contained
Each feature under `src/features/` owns its model, repository, service, schemas, types, and components. Cross-feature imports go through the service layer, never directly to another feature's repository.
```typescript
// CORRECT - feature calls another feature's service
import { StoreService } from '@/features/stores/service';

// WRONG - feature reaches into another feature's repository
import { storeRepository } from '@/features/stores/repository';
```

### 3. API routes are thin handlers
API routes ONLY: validate input (Zod), call service, return response. No business logic in route files.
```typescript
// app/api/products/route.ts
export async function POST(request: NextRequest) {
  const body = await request.json();
  const validated = createProductSchema.parse(body);       // Zod validation
  const product = await ProductService.create(validated);  // Service call
  return NextResponse.json(product, { status: 201 });      // Response
}
```

### 4. Repositories are the ONLY DB access layer
Only repository files import `db` (from `@/db/client`) and the Drizzle tables. Services never call `db.select/insert/update/delete` directly — they call repository methods, which return plain `I*` objects.

### 5. Middleware handles tenant resolution
`middleware.ts` reads the `Host` header, resolves it to a store, and sets `x-store-id` and `x-store-slug` headers. Server Components read these via `getTenant()` from `src/shared/lib/tenant.ts`.

### 6. Admin routes bypass tenant resolution
The middleware SKIPS paths starting with `/admin`, `/api`, `/_next`. Admin routes get `storeId` from request params or body, NOT from headers.

### 7. Theming via CSS custom properties
Theme colors/fonts are injected as CSS variables on `<html>` by root layout. Tailwind extends with these variables. Components use `bg-primary`, `text-secondary`, etc.

### 8. Role-based authentication system
- **Customers:** per-store accounts, JWT in `customer-token` cookie
- **Admins:** global accounts, JWT in `admin-token` cookie
- **Admin roles** are stored in the `Role` collection with fields: `name`, `description`, `permissions[]`, `isSuperAdmin: boolean`
- **AdminUser** has `roleId` (required ref to Role) and `assignedStores[]` — no inline `role` enum or `permissions` array
- Permissions are resolved **at runtime** by populating `roleId` — no denormalized copy. Update a Role's permissions and all admins with that role get the change immediately.
- `getAdminDbUser()` returns `IAdminUserWithRole` (admin + populated `.role`)
- `hasPermission()` and `canAccessStore()` accept both flat `{ isSuperAdmin, permissions }` and nested `{ role: { isSuperAdmin, permissions } }` shapes
- SuperAdmin bypass: `role.isSuperAdmin === true` grants unrestricted access (replaces old `role === "superadmin"` enum check)
- Role deletion is blocked if admins are still assigned to it

### 9. File uploads go to RustFS
All file uploads go to RustFS via S3-compatible API using `@aws-sdk/client-s3`. Use `src/shared/lib/storage.ts` for all upload/delete operations. Never store files locally in production.

### 10. Repositories return plain mapped objects
Drizzle rows are already plain objects. Repositories map each row to its `I*` interface via a `toIX(row)` helper (e.g. `toIUser`), translating `id` → `_id` and `null` → sensible defaults. `jsonb`/`Date` values pass straight through; no `.lean()` / `JSON.parse(JSON.stringify())` needed.

### 11. Auth is split: schema vs. logic
The `auth` Role/AdminUser model in CLAUDE rule #8 still applies, but: admin/customer rows live in `src/db/schema/auth.ts` (`users`, `adminUsers`, `roles` referenced via `roleId`). Permissions are resolved at runtime by joining/loading the role — same behavior, Drizzle joins instead of Mongoose `.populate()`.

## SEO
Every storefront page needs `generateMetadata()` via `createStoreMetadata` (canonical, Open Graph); product pages add Product + BreadcrumbList JSON-LD. Full rules: `.claude/rules/seo.md` (loads automatically for page/SEO files).

## Local Development
Env vars: copy `.env.example` (storage reads `S3_*`, falling back to `RUSTFS_*`; see `src/shared/lib/storage.ts`).
1. Add to `/etc/hosts`: `127.0.0.1 shirts.localhost punjabi.localhost shoes.localhost`
2. Start PostgreSQL locally (set `DATABASE_URL`)
3. Start RustFS / S3-compatible storage locally
4. Run `npm run db:migrate` to apply schema, then `npm run db:seed` to create demo stores
5. Run `npm run dev`
6. Visit `http://shirts.localhost:3000` and `http://punjabi.localhost:3000` to see different stores

## Database Migrations (Drizzle)
Scripts (`package.json`): `db:generate`, `db:migrate`, `db:push`, `db:studio`, `db:seed`.

Workflow when changing a table:
1. Edit the table in `src/db/schema/*.ts`.
2. `npm run db:generate` — diffs schema vs. last snapshot, writes a new `src/db/migrations/NNNN_*.sql` + snapshot + journal entry.
3. `npm run db:migrate` — applies pending migrations to the DB pointed at by `DATABASE_URL`.

**Critical gotcha:** `db:migrate` tracks applied migrations in the `__drizzle_migrations` table. If a journal entry exists but its `ALTER`/`CREATE` never actually ran against the DB, migrate considers it applied and silently skips it — you then hit `column X does not exist` at runtime. If that happens, apply the missing DDL directly (idempotent `ALTER TABLE ... ADD COLUMN IF NOT EXISTS ...`) and verify against `information_schema.columns`. Always run `db:migrate` after pulling new migrations, and confirm new columns exist before assuming a feature works.

## Internationalization (i18n)
- Configured via `next-intl`. Locales: `en` (default), `bn`. `localeDetection` is disabled.
- **Storefront language is in the URL** (ADR 0004): English unprefixed, Bangla under `/bn`. Storefront routes live in `src/app/[locale]/(storefront)/`. In storefront code use `Link`, `useRouter`, `usePathname`, `redirect`, `getPathname` from `@/i18n/navigation` — never `next/link` / `next/navigation` for these, or links drop the `/bn` prefix. Admin is outside `[locale]` and keeps `next/link` (its locale falls back to the `NEXT_LOCALE` cookie).
- hreflang/canonical come from `createStoreMetadata` (`src/shared/lib/seo.ts`); pass `hasBanglaContent` for pages whose own content may lack Bangla.
- Translation bundles live in `messages/{locale}.json`.
- Server-side locale resolution: `src/i18n/request.ts`. Routing config: `src/i18n/routing.ts`.
- One-off migration script: `npx tsx scripts/migrate-i18n.ts`.

## UI / UX
Use the primitives from `@/shared/components/ui`, never hand-rolled controls. Admin stays brand-neutral (no tenant colors). Full design spec: `.claude/rules/ui-design-spec.md` (loads automatically for `.tsx` files).

## Coding Conventions
- Use TypeScript strict mode
- Validate all API inputs with Zod schemas (defined in feature's `schemas.ts`)
- Use Next.js App Router conventions (Server Components by default, `"use client"` only when needed)
- API routes return `NextResponse.json()` with appropriate status codes
- Use `async/await` throughout, no callbacks
- Error responses follow: `{ error: "message" }` format
- Use named exports for components, default exports only for page/layout files
- Use barrel exports (`index.ts`) for shared/ui components
- Keep heavy, admin-only components out of the shared/ui barrel (storefront imports it, so everything it exports ships to shoppers). `RichTextEditor` (TipTap) is imported directly from `@/shared/components/ui/RichTextEditor`.
- Import features via `@/features/...`, shared via `@/shared/...`
- Repositories return plain mapped `I*` objects (never raw Drizzle row builders / query objects to services)
- Services throw typed errors, API routes catch and map to HTTP status codes
- DB access only in repositories via `db` from `@/db/client`; tables from `@/db/schema`
