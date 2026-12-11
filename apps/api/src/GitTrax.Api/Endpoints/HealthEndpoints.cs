namespace GitTrax.Api.Endpoints;

public static class HealthEndpoints
{
    public static RouteGroupBuilder MapHealthEndpoints(this RouteGroupBuilder group)
    {
        group.MapGet("/health", () => Results.Ok(new HealthResponse(
                Status: "Healthy",
                Service: "GitTrax.Api",
                Version: typeof(HealthEndpoints).Assembly.GetName().Version?.ToString() ?? "1.0.0",
                Timestamp: DateTimeOffset.UtcNow)))
            .WithName("GetHealth")
            .WithTags("Health");

        return group;
    }
}

public sealed record HealthResponse(string Status, string Service, string Version, DateTimeOffset Timestamp);
