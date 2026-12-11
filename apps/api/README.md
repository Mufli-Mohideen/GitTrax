# GitTrax.Api

ASP.NET Core (.NET 9) Web API for GitTrax.

## Run

```bash
dotnet run --project apps/api/src/GitTrax.Api
```

The API listens on `http://localhost:5080`.

| Method | Route         | Description           |
|--------|---------------|-----------------------|
| GET    | `/api/health` | Service health check  |
| GET    | `/openapi/v1.json` | OpenAPI document (Development only) |
