# API server

Start the TypeScript API and MySQL with Docker Compose.

```sh
docker compose up --build
```

Compose waits for MySQL to accept queries. The API runs pending Umzug migrations before listening on port 3000. The first migration creates `examples`, and Umzug records applied migrations in `SequelizeMeta`.

Check the database connection from another terminal.

```sh
curl -i http://127.0.0.1:3000/health
```

Each request runs a database query. A successful query returns HTTP 200 with `{"status":"ok"}`. A failed query returns HTTP 503 with `{"status":"unhealthy"}`.

## Create a migration

Run the generator locally with Node.js and npm. It needs no installed packages.

```sh
npm run migration:create -- add-example-column
```

Edit the generated `src/migrations/<UTC timestamp>-add-example-column.ts` file, then run `docker compose up --build` again to apply it.

The Compose credentials are for local development. MySQL stays on the Compose network and stores its data in a named volume that survives `docker compose down`.
