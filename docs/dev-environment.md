# Development environment

Use Docker Desktop with Linux containers and Docker Compose v2. On Windows,
install Git for Windows for the check launcher. The app uses Node 24.22.1,
Corepack and Yarn 4.18.1 inside the container.

## Start

From the repository root in PowerShell or a Unix terminal run

```sh
docker compose up -d
docker compose logs -f app
```

Compose builds the image on first use, installs dependencies from yarn.lock
and starts Vite on port 5173. Wait for the Vite URL and open http://localhost:5173/.
Ctrl+C exits the log viewer. Do not start a second Vite process.

## Yarn

```sh
docker compose exec app yarn --version
docker compose exec app yarn install --immutable
docker compose exec -T app yarn build
```

Run these commands on the host. Inside the /app shell use just `yarn build`.
The repository is mounted at /app. The production files go into dist/.
If the Dockerfile changes, use `docker compose up -d --build`.

## Stop

Run `docker compose down` from the host. Closing the browser tab resets the demo data.
