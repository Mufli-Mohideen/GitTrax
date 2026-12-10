# Architecture

GitTrax uses a monorepo so the frontend and backend live, version and ship together.

| Path       | Stack                         | Responsibility                  |
|------------|-------------------------------|---------------------------------|
| `apps/api` | .NET 9, ASP.NET Core Web API  | REST API, business logic, data |
| `apps/web` | React, TypeScript, Vite       | Browser UI                      |

In development the frontend runs on Vite's dev server and proxies `/api` requests to the backend.
