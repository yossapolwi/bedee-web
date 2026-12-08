# SQL injection audit — bedee-web `app/`

**Date:** 2026-12-08  
**Branch context:** `security/node-26-upgrade`

## Summary

- **Runtime app code** (`app/src/`) does not build SQL with string concatenation. Data access goes through **Payload CMS 3** on **`@payloadcms/db-postgres`** (Drizzle), which binds `where` values as parameters.
- **Raw SQL** exists only in **`app/src/migrations/*`** as static `sql\`...\`` templates (schema migrations, not request handling).
- **Scripts** (`app/scripts/`) use the Payload Local API only; no direct `pg` / `sql.raw` usage found.

## User input → database paths

| Entry | Input | Query shape | Mitigation |
|-------|--------|-------------|------------|
| `/article?category=&page=` | `searchParams` | `payload.find` `where: { 'category.slug': { equals } }`, `page` | `sanitizeSlugQueryValue`, `parseListPageParam` |
| `/article/:category/:slug` | route params | `and` + `equals` on slug and category | `sanitizeSlugQueryValue` → `notFound` if invalid |
| `/[slug]`, services fallback | route param | `slug: { equals }` | `sanitizeSlugQueryValue` |
| `/promotion/:slug`, `/news-activities/:slug`, `/health-mall/:slug` | route param | `slug: { equals }` | `sanitizeSlugQueryValue` |
| `/news-activities?page=` | `searchParams` | Payload pagination `page` | `parseListPageParam` |
| REST `/api/*`, GraphQL | Payload parsers | Framework query builders | Access control + parameterized SQL |
| Public form `create` | JSON body | Hooks + ORM | No raw SQL; rate limit uses `count` + `where` on IP field |
| Preview `/next/preview?path=` | `path` query | No DB read of path | `isSafeAppRelativePath` (open redirect) |

## Tests

```bash
cd app && npm test
```

- `src/lib/queryInput.test.ts` — injection probes on slug/page helpers + static scan for `sql.raw` / string-built SQL in `src/` (excluding migrations).

## Residual notes

- Payload **REST** clients can send structured `where` queries; collection **access** rules and (for drafts) `readPublishedUnlessAuthenticated` are the authorization boundary, not SQL escaping.
- Re-run the static test after adding any direct Postgres client or raw SQL in `src/`.