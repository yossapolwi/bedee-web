# Docker Compose — local Postgres and proxy fixtures

Isolated Postgres on port **5433** plus optional nginx proxies for **`rateLimitCreate`** checks. Uses **`app/.env.docker.local`** (not `.env`) so shared Supabase settings stay untouched.

## Should the Next app run in Docker?

| Approach | When to use |
|----------|-------------|
| **Postgres (+ proxy) in Compose, app on host** (`npm run dev:docker`) | **Default.** Faster HMR, matches how the team runs Node 26 locally; nginx proxies to `host.docker.internal:3000`. |
| **App in Compose** (`--profile stack` or `full`) | No local Node install, CI-style smoke tests, or you want `docker compose up` to run everything. Slower file watching on macOS (`WATCHPACK_POLLING` enabled). |

Vercel production does not use this Compose file; it is only for local/isolated testing.

## 1. Start services

From `app/`:

**Recommended (DB + proxy, app on host):**

```bash
docker compose up -d postgres
docker compose --profile proxy up -d
```

**All-in-Docker (DB + app, optional nginx → app):**

```bash
docker compose --profile stack up -d --build
# with rate-limit proxies:
docker compose --profile full up -d --build
```

| Service      | URL / port                          |
|-------------|--------------------------------------|
| Postgres    | `postgresql://bedee:bedee_local_dev@localhost:5433/bedee` (host) / `@postgres:5432` (inside Compose) |
| Next (host) | http://localhost:3000 — `npm run dev:docker` |
| Next (stack)| http://localhost:3000 — `app` service |
| Edge proxy  | :8080 — trusted XFF (`proxy` → host, `full` → `app`) |
| Naive proxy | :8081 — client XFF (`proxy` → host, `full` → `app`) |

## 2. Create `.env.docker.local`

```bash
cd app
cp docker/env.docker.local.example .env.docker.local
# Fill PAYLOAD_SECRET and USER_BOOTSTRAP_SECRET (openssl rand -hex 32 each)
```

This file is gitignored (`.env.*`). Never commit real values.

If you also use `.env` / `.env.local` for Supabase, run **`npm run dev:docker`** (not `npm run dev`). It sources `.env.docker.local` in the shell before Next starts (shell env wins over `.env.local` for `DATABASE_URI` when exported first). Alternatively export the file yourself: `set -a && source .env.docker.local && set +a && next dev`.

## 3. Schema migrate (once per fresh volume)

```bash
nvm use
npm run migrate:docker
```

## 4. Run the app

**On the host (recommended):**

```bash
npm run dev:docker
```

**Or only via Compose** (after `migrate:docker` on the host at least once):

```bash
docker compose --profile stack up -d --build
```

Create an admin if needed (empty `users` table):

```bash
set -a && source .env.docker.local && set +a
curl -sS -X POST http://127.0.0.1:3000/api/users \
  -H 'Content-Type: application/json' \
  -H "x-bootstrap-secret: $USER_BOOTSTRAP_SECRET" \
  -d '{"email":"admin@example.com","password":"long-local-only-password"}'
```

## 5. Verify rate limit (audit item 1)

```bash
./scripts/verify-rate-limit-local.sh
```

**Interpretation**

| Step | What it shows |
|------|----------------|
| Direct `:3000` | No `X-Forwarded-For` → hook **fail-open** (all 4 POSTs succeed). Expected locally. |
| Naive `:8081` + fixed `203.0.113.99` | Limit **works when an IP is present** → 4th POST should fail. |
| Naive + rotating `203.0.113.{1..4}` | **Bypass** if each request uses a new first XFF hop. |

Confirm in admin: **Contact Submissions** → `ipAddress` values match the scenario.

**Edge proxy `:8080`:** nginx sets `X-Forwarded-For` to the real client IP; spoofed headers from curl are not forwarded. Mimics a **trusted edge** (similar intent to Vercel overwriting client-supplied XFF).

## 6. Tear down

```bash
docker compose --profile proxy down
docker compose down          # keeps volume
docker compose down -v       # deletes local DB data
```