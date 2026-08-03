# Konect API

NestJS + PostgreSQL + Prisma backend for the Konect blog platform.

## Stack

- **NestJS 10** (TypeScript)
- **PostgreSQL** via **Prisma ORM**
- **JWT auth** (short-lived access token + rotating, revocable refresh token) with **Passport**
- **bcrypt** password hashing
- **class-validator** / **class-transformer** for request validation
- **Multer** + optional **Cloudinary** for image uploads (falls back to local disk)
- **Swagger** at `/docs`
- **Helmet**, **CORS**, and **@nestjs/throttler** rate limiting
- Optional **Redis** caching via `cache-manager`
- **Docker** / **docker-compose** for Postgres (+ Redis) and production builds

## Getting started (local)

1. Start the datastores:
   ```bash
   docker compose -f docker-compose.dev.yml up -d
   ```
2. Copy the env file and adjust secrets:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate the Prisma client and run migrations:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
5. Seed demo data (creates categories, tags, sample posts, and a demo admin — `admin@Konect.dev` / `Password123!`):
   ```bash
   npm run prisma:seed
   ```
6. Start the API:
   ```bash
   npm run start:dev
   ```

API runs at `http://localhost:3000/api`. Swagger docs at `http://localhost:3000/docs`.

> **Note on `prisma generate`:** it downloads a platform-specific query engine binary the first time you run it. If you're behind a restrictive network/proxy, make sure `binaries.prisma.sh` (or your configured `PRISMA_ENGINES_MIRROR`) is reachable, or generate the client once on a machine with normal internet access and commit/copy the generated `node_modules/.prisma` output.

## Auth model

- **Access token**: short-lived JWT (default 15m), sent as `Authorization: Bearer <token>` or via an httpOnly `accessToken` cookie.
- **Refresh token**: longer-lived JWT (default 7d). Its SHA-256 hash is stored in the `refresh_tokens` table so it can be revoked. `POST /auth/refresh` verifies the token, checks it hasn't been revoked/expired, **rotates** it (revokes the old one, issues a new pair), and returns fresh tokens. `POST /auth/logout` revokes the current (or all) refresh tokens for the user.
- Routes are **protected by default** — a global `JwtAuthGuard` runs on every route unless it's annotated `@Public()`. Semi-public routes (blog listing/detail) use `@Public()` + `OptionalJwtAuthGuard` so they work for anonymous visitors but still personalize `isLiked`/`isBookmarked` when a valid token is present.
- `@Roles(Role.ADMIN)` + `RolesGuard` protect admin-only routes (category management). Blog/comment edit-or-delete checks ownership (`authorId === userId`) OR admin role in the service layer.

## API overview

All routes are prefixed with `/api` (configurable via `API_PREFIX`).

| Area | Routes |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/profile`, `PUT /auth/profile` |
| Users | `GET /users/:username` — public author profile |
| Blogs | `GET /blogs` (search/filter/sort/paginate), `GET /blogs/:id`, `POST /blogs`, `PATCH /blogs/:id`, `DELETE /blogs/:id` |
| Categories | `GET /categories`, `GET /categories/:id`, `POST /categories` (admin), `PATCH /categories/:id` (admin), `DELETE /categories/:id` (admin) |
| Comments | `GET /comments/blog/:blogId`, `POST /comments`, `PATCH /comments/:id`, `DELETE /comments/:id` |
| Likes | `POST /likes/:blogId`, `DELETE /likes/:blogId` |
| Bookmarks | `GET /bookmarks`, `POST /bookmarks/:blogId`, `DELETE /bookmarks/:blogId` |
| Uploads | `POST /uploads/image` (multipart `file` field) |

### `GET /blogs` query params

`page`, `limit` (max 50), `search`, `categoryId`, `tag` (slug), `authorId`, `status` (defaults to `PUBLISHED`), `sort` (`recent` | `popular` | `discussed` | `reading`).

## Database

Schema lives in `prisma/schema.prisma`: `User`, `RefreshToken`, `Category`, `Tag`, `Blog`, `BlogTag` (explicit join table), `Comment` (self-referential for replies), `Like`, `Bookmark`. Enums: `Role` (`USER`/`ADMIN`), `BlogStatus` (`DRAFT`/`PUBLISHED`). Cascading deletes are set on all user/blog-owned relations; indexes cover the columns used for lookups and filtering.

Useful commands:
```bash
npx prisma studio         # visual DB browser
npx prisma migrate dev    # create + apply a migration in development
npx prisma migrate deploy # apply migrations in production (no prompts)
```

## Image uploads

`POST /uploads/image` accepts a single `multipart/form-data` field named `file` (5MB limit, images only). If `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` are set, files upload to Cloudinary and the response returns the secure URL. Otherwise, files are written to `./uploads` and served at `/uploads/<filename>`.

## Environment variables

See `.env.example`. At minimum, set `DATABASE_URL`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` before running in anything beyond local dev.

## Deployment (Railway / Render)

1. Provision a PostgreSQL instance (both platforms offer managed Postgres) and, optionally, Redis.
2. Set the environment variables from `.env.example` in your service's dashboard — especially `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `CORS_ORIGIN` (your deployed frontend's origin).
3. Build command: `npm ci && npx prisma generate && npm run build`
4. Release/start command: `npx prisma migrate deploy && npm run start:prod`
5. Alternatively, deploy the included `Dockerfile` directly — both Railway and Render can build from it. `docker-compose.yml` is provided as a reference for running Postgres + Redis + the API together (e.g. on a VPS); on Railway/Render you'll typically use their managed Postgres/Redis add-ons instead of the `postgres`/`redis` services in that file.

## Connecting the frontend

The React frontend's `src/services/api.js` already targets `VITE_API_URL` (default `/api`). Point it at this API, e.g. `VITE_API_URL=http://localhost:3000/api`, and swap the mock calls in `AuthContext`/`BlogContext` for the corresponding `authApi` / `blogsApi` / `commentsApi` / `likesApi` calls.
