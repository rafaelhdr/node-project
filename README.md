# nodeproject

> Example project to test [Render.com](https://render.com) deployments — not intended for production use.

Simple Node.js app with a form to write posts and a list showing them in descending order.

## Stack

- **Node.js** + **Express** with **EJS** templates
- **PostgreSQL** (or in-memory store for local dev)

## Quick start

```bash
yarn install
yarn start
```

Runs on `http://localhost:3000` using the default in-memory database.

## Docker

```bash
docker compose up --build
```

Starts the app with a PostgreSQL database. The app auto-migrates the `posts` table on startup.

## Database

| Env var | Default | Description |
|---|---|---|
| `DB_TYPE` | `memory` | Set to `postgres` to use PostgreSQL |
| `POSTGRES_HOST` | `localhost` | PostgreSQL host |
| `POSTGRES_PORT` | `5432` | PostgreSQL port |
| `POSTGRES_DB` | `nodeproject` | Database name |
| `POSTGRES_USER` | `postgres` | Database user |
| `POSTGRES_PASSWORD` | `postgres` | Database password |

When `DB_TYPE=memory`, no external database is needed — posts live only as long as the process runs.
