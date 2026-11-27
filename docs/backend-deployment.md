# Backend startup and Render deployment

## Local development

Run `npm ci --prefix backend` from the repository root. Put `MONGODB_URI`
and optionally `PORT` in `backend/.env`, then run `npm start --prefix backend`
or `node backend/server.js`. The server always loads `backend/.env` regardless
of the working directory. Environment variables supplied by the host take priority.

The API listens only after MongoDB connects. Missing configuration or a failed
connection exits with code 1. Database server selection is limited to 10 seconds.
`GET /` checks that the HTTP server is running; `GET /recipes` also exercises a
database query. An empty array means the database query succeeded with no recipes.

## Existing Render service

In Settings > Build & Deploy, use:

| Setting | Value |
| --- | --- |
| Root Directory | `backend` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/` |

In Environment, set `MONGODB_URI` to the MongoDB connection string, including
the intended database name. The local `.env` is ignored by Git and is not sent
to Render. Let Render provide `PORT`.

`ENOTFOUND` means the MongoDB hostname cannot be resolved. Check the cluster's
status in Atlas and copy the current connection string from Connect > Drivers.
Changing the IP access list alone will not repair a hostname that does not exist.

If MongoDB connection fails, verify the database user/password, cluster state,
and that MongoDB Atlas Network Access allows the service's outbound IP ranges
(shown in Render). Do not paste credentials into logs or commit `.env`.

Deploy the updated source and check Logs for `Connected to MongoDB` and
`Server running`. Then request `/recipes` to verify database access.
Adding `render.yaml` does not change an existing manually configured service;
update its Dashboard settings explicitly. The file can also configure a Blueprint.

The frontend's `VITE_API_URL` must be the backend origin, without `/recipes`.
Rebuild the frontend after changing this value.

References: [Render monorepos](https://render.com/docs/monorepo-support),
[Node/Express deployment](https://render.com/docs/deploy-node-express-app).
