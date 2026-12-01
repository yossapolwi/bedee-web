# Supabase migration to the company project

This project uses Payload CMS with Postgres. Payload data is stored in the
`public` schema. Uploaded media is stored in Vercel Blob, not Supabase Storage.

## Choose the migration method

If the company can take ownership of the existing Supabase project, use
Supabase's **Transfer project** feature. This avoids a database dump.

If the company already has a separate Supabase project, follow the dump and
restore procedure below.

## 1. Create the company Supabase project

Create the target project, preferably in the same region as the current
project.

In each project, open:

`Project Settings -> Database -> Connection pooling -> Session pooler`

Use the session pooler connection for migration, normally port `5432`.
Supabase recommends session mode for `pg_dump` and `pg_restore`.

Do not use the repository's Vercel runtime connection for migration. The app
uses port `6543` for runtime pooling, while migration should use session
pooling on port `5432`.

## 2. Install PostgreSQL client tools

On macOS:

```bash
brew install libpq
brew link --force libpq
```

Check that the tools are available:

```bash
pg_dump --version
pg_restore --version
```

## 3. Dump the current database

Do not commit connection strings or passwords. Use placeholders below and let
PostgreSQL prompt for each password, or use a secure local `.pgpass` file.

```bash
export SOURCE_DB_URL='postgresql://postgres.<source-ref>@aws-0-<region>.pooler.supabase.com:5432/postgres?sslmode=require'
export TARGET_DB_URL='postgresql://postgres.<target-ref>@aws-0-<region>.pooler.supabase.com:5432/postgres?sslmode=require'

mkdir -p ~/bedee-migration
cd ~/bedee-migration

pg_dump \
  --dbname="$SOURCE_DB_URL" \
  --format=directory \
  --jobs=2 \
  --no-owner \
  --no-privileges \
  --no-subscriptions \
  --schema=public \
  --file=./db_dump
```

The `public` schema is appropriate for this Payload project. If the source
project contains custom schemas that also need to be migrated, remove
`--schema=public`.

For a production migration, pause writes or put the source application into
maintenance mode while dumping so the source and target remain consistent.

## 4. Restore into the company database

The target database should be empty or disposable before restoring.

```bash
pg_restore \
  --dbname="$TARGET_DB_URL" \
  --format=directory \
  --jobs=2 \
  --no-owner \
  --no-privileges \
  --verbose \
  ./db_dump
```

If a previous restore partially failed, recreate/reset the target project
before retrying instead of repeatedly restoring into a partially populated
database.

## 5. Verify the migration

Run these checks against both databases and compare the counts:

```bash
psql "$SOURCE_DB_URL" -c "
select count(*) as users from public.users;
select count(*) as media from public.media;
select count(*) as posts from public.posts;
select count(*) as pages from public.pages;
"

psql "$TARGET_DB_URL" -c "
select count(*) as users from public.users;
select count(*) as media from public.media;
select count(*) as posts from public.posts;
select count(*) as pages from public.pages;
"
```

Then test the Payload admin, frontend pages, login, images, and forms using the
company database.

## Project-specific requirements

- Keep the existing `PAYLOAD_SECRET` unchanged. Changing it can invalidate
  Payload authentication/session behavior.
- Change `DATABASE_URI` to the company project's pooled runtime connection in
  `app/.env` and Vercel.
- For Vercel runtime, use the transaction pooler connection documented in
  `app/ENV_SETUP.md`, normally port `6543`.
- Keep the existing `BLOB_READ_WRITE_TOKEN`, because media is stored in Vercel
  Blob.
- Do not run the initial Payload migration against the target after restoring;
  the dump already contains the schema and data.
- A database dump does not transfer Supabase roles, API keys, dashboard
  settings, redirect URLs, webhooks, or project secrets.
- Supabase Auth users require a separate migration plan. This project appears
  to use Payload's own `users` collection instead.
- Supabase Storage objects require a separate copy operation. Database dumping
  does not copy object-storage files.

## Configure Vercel

Set these variables for both Preview and Production:

```text
DATABASE_URI=<company Supabase transaction-pooler URI>
PAYLOAD_SECRET=<same existing value>
BLOB_READ_WRITE_TOKEN=<existing Vercel Blob token>
NEXT_PUBLIC_SERVER_URL=<production URL>
```

After verification, deploy the project to Vercel.

## References

- [Supabase: Migrate from Postgres to Supabase](https://supabase.com/docs/guides/platform/migrating-to-supabase/postgres)
- [Repository environment setup](../app/ENV_SETUP.md)
