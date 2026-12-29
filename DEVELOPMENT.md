# Local Development and Verification

Run commands from the corresponding app directory. On Windows PowerShell, use
`npm.cmd` if the execution policy blocks `npm.ps1`.

## Static checks and tests

```powershell
cd backend
npm.cmd run test
npm.cmd run lint
npm.cmd run build
```

```powershell
cd frontend
npm.cmd run lint
npm.cmd run build
```

The frontend currently has no test script. TypeScript checks can be run with:

```powershell
cd backend
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
cd ..\frontend
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
```

## Run both applications locally

Start the backend from `backend` with `npm.cmd run dev` (port 3000). Start the
frontend from `frontend` with `npm.cmd run dev` (port 3001, using Webpack for
development to avoid the current Turbopack client manifest issue). Frontend API
requests use the same-origin `/api` path and are proxied to the backend using
`BACKEND_URL=http://localhost:3000` in `frontend/.env.local`. The automation
worker is not needed for normal UI/API development; start it separately only
when exercising automation.

Invoice PDF generation uses the installed Chrome or Edge executable on Windows.
If the browser is installed in a custom location, set
`CHROME_EXECUTABLE_PATH` in `backend/.env` to the browser executable path.
Linux deployments use the bundled `@sparticuz/chromium` binary.

## Database migration

The P1 migration adds token versioning, invoice sequence allocation, and unique
indexes. Check the target database and migration state before changing it:

```powershell
cd backend
npm.cmd exec prisma migrate status
```

Before applying migrations to any database, take a provider-supported backup
and resolve duplicate invoice numbers or Midtrans transaction IDs reported by
the migration preflight. Then apply the checked-in migrations with:

```powershell
npm.cmd exec prisma migrate deploy
```

This repository does not specify a hosting provider or backup service, so the
backup and restore commands must come from the operator for the target database.
