# Backend startup and Render deployment

## Environment variables

The server loads `backend/.env` regardless of the working directory.
Environment variables supplied by the host take priority. Never commit `.env`.

| Variable | Required | Local value | Render value |
| --- | --- | --- | --- |
| `MONGODB_URI` | ✅ | Atlas connection string, including the database name | same |
| `SESSION_SECRET` | ✅ | any long random string | a different long random string |
| `FRONTEND_URL` | ✅ | `http://localhost:5173` | exact Vercel URL, no trailing slash |
| `NODE_ENV` | ✅ in production | `development` | `production` |
| `PORT` | optional | `3000` | leave unset (Render provides it) |
| `AI_PROVIDER` | optional | `groq` (default) or `huggingface` | same |
| `GROQ_API_KEY` | for AI with Groq | from [console.groq.com/keys](https://console.groq.com/keys) | same |
| `HF_API_KEY` | for AI with Hugging Face | Hugging Face token | same |
| `AI_MODEL` | optional | overrides the provider's default model | same |
| `UNSPLASH_ACCESS_KEY` | optional | Unsplash access key (food photos for AI recipes) | same |
| `AI_RATE_LIMIT` / `AI_RATE_WINDOW_MINUTES` | optional | default 5 requests per 1 minute per IP | same |
| `DNS_SERVERS` | optional | e.g. `8.8.8.8,1.1.1.1` if Atlas hostnames won't resolve locally | usually unset |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | only for `createAdmin.js` | admin account to create | not needed |

Startup stops when `MONGODB_URI`, `SESSION_SECRET` or `FRONTEND_URL` is
missing (`FRONTEND_URL` is also used by the trusted-origin check, so it is
needed locally too).

Without `GROQ_API_KEY` (or `HF_API_KEY` with `AI_PROVIDER=huggingface`) the
server still starts, but `POST /recipes/generate` answers `503` and the page
shows "AI recipes are not available right now." The server log says which key is
missing. Without `UNSPLASH_ACCESS_KEY`, AI recipes use a default food photo.

**Why `NODE_ENV` matters:** in production the session cookie is `Secure` and
`SameSite=None` so the Vercel frontend can send it to Render over HTTPS. On
`http://localhost` a `Secure` cookie is never stored, so admin login would
appear to succeed and then immediately report "not logged in". Keep
`NODE_ENV=development` locally.

## Local development

Run `npm ci --prefix backend` from the repository root. Create `backend/.env`
using the table above, then run `npm run dev --prefix backend` (auto-restarts
on code changes; restart it manually after editing `.env`) or
`npm start --prefix backend`.

To fill a database, run these inside `backend/`:

- `node seed.js` replaces **all** recipes with the sample data.
- `node createAdmin.js` creates the admin account from `ADMIN_EMAIL` /
  `ADMIN_PASSWORD`.

The API listens only after MongoDB connects. Database server selection is
limited to 10 seconds. `GET /` checks that the HTTP server is running;
`GET /recipes` also exercises a database query. An empty array means the
database query succeeded with no recipes.

If the browser shows CORS errors with `404` responses, check that nothing else
(for example a Next.js dev server) is also listening on port 3000.

## Existing Render service

In Settings > Build & Deploy, use:

| Setting | Value |
| --- | --- |
| Root Directory | `backend` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/` |

In Environment, set the Render values from the table above. The local `.env`
is ignored by Git and is not sent to Render. The backend dependencies need
Node 20.19+; set `NODE_VERSION` in Environment if Render picks an older version.

`ENOTFOUND` means the MongoDB hostname cannot be resolved. Check the cluster's
status in Atlas and copy the current connection string from Connect > Drivers.
Changing the IP access list alone will not repair a hostname that does not exist.

If MongoDB connection fails, verify the database user/password, cluster state,
and that MongoDB Atlas Network Access allows the service's outbound IP ranges
(shown in Render). Do not paste credentials into logs or commit `.env`.

Deploy the updated source and check Logs for `Connected to MongoDB` and
`Server running`. Then request `/recipes` to verify database access, and try
**Create with AI** on the live site to verify the AI keys.

Adding `render.yaml` does not change an existing manually configured service;
update its Dashboard settings explicitly. The file can also configure a Blueprint,
which asks for every `sync: false` value and generates `SESSION_SECRET`.

## Frontend (Vercel)

The frontend's `VITE_API_URL` must be the backend origin, without `/recipes`.
Rebuild the frontend after changing this value.

References: [Render monorepos](https://render.com/docs/monorepo-support),
[Node/Express deployment](https://render.com/docs/deploy-node-express-app).
