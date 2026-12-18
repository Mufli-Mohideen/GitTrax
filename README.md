# GitTrax

GitTrax is an early-stage academic research prototype that helps individual software
developers understand what their historical GitHub activity suggests about their
engineering practices: problem resolution, code quality and maintainability, test coverage
maintenance, code-review follow-through and code-review participation.

GitHub activity is treated as evidence of observed patterns, not as proof of competence.
The current frontend uses fictional demonstration data and a simulated GitHub connection.
See [apps/web/README.md](apps/web/README.md) for details.

The repository is a monorepo containing a React frontend and a .NET backend.

## Repository layout

```
GitTrax/
├── apps/
│   ├── api/        # .NET 9 Web API (backend)
│   └── web/        # React + TypeScript + Vite + MUI (frontend)
├── docs/           # Project documentation
├── GitTrax.sln     # .NET solution
└── package.json    # Root scripts for the monorepo
```

## Prerequisites

- [.NET SDK 9](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/) and npm

## Getting started

```bash
# Install frontend dependencies (npm workspaces)
npm install

# Restore backend packages
dotnet restore

# Run the API and the web app together
npm run dev
```

| App      | URL                          |
|----------|------------------------------|
| Web      | http://localhost:5173        |
| API      | http://localhost:5080        |
| OpenAPI  | http://localhost:5080/openapi/v1.json |

The Vite dev server proxies `/api/*` to the backend, so the frontend calls relative URLs such as `/api/health`.

## Scripts

| Command             | Description                         |
|---------------------|-------------------------------------|
| `npm run dev`       | Run API (`dotnet watch`) and web together |
| `npm run dev:api`   | Run only the API                    |
| `npm run dev:web`   | Run only the web app                |
| `npm run build`     | Build API (Release) and web         |
| `npm run lint`      | Lint the web app                    |
