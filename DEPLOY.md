# Deploying to Vercel and connecting Neon (Postgres)

Follow these steps to configure environment variables and test locally.

1) Vercel environment variables

- In your Vercel Project > Settings > Environment Variables add these keys:
  - `DATABASE_URL` = your Neon/Postgres connection string (e.g. postgres://user:pass@host:5432/dbname)
  - `JWT_SECRET` = a long random secret used to sign JWT tokens

  Do NOT commit real credentials to the repository. Use the `.env.example` as a template.

2) Local testing with Vercel CLI (Windows PowerShell)

Set the env vars in your shell and run `vercel dev` so `/api/*` endpoints are available locally:

```powershell
$env:DATABASE_URL = 'postgres://username:password@host:5432/dbname'
$env:JWT_SECRET = 'replace-with-a-long-random-secret'
cd <project-folder>
npm install
npx vercel dev
```

3) Health / env check endpoint

After deployment (or in `vercel dev`) you can call:

GET /.vercel/functions/env-check  (or `/api/env-check` in local dev)

It returns JSON describing whether `DATABASE_URL` and `JWT_SECRET` are present and whether a minimal DB query succeeded.

4) Approving users

Newly registered users are created with `status = 'pending'`. You will need to approve them by changing the `status` to `active` in the `users` table (via a DB client or an admin API). If you want, I can add an `/api/approve-user` endpoint to approve users from the admin UI.

5) Notes

- If Neon requires special SSL options you may need to adjust `api/db.js` to provide `ssl` options for `pg.Pool`.
- For production, ensure `JWT_SECRET` is a long, unpredictable value and rotate it as needed.
