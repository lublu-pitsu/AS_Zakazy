import type { RouteDefinition } from "./routes.js";

const httpMethods = new Set(["get", "put", "post", "delete", "options", "head", "patch", "trace"]);

export interface OpenApiDocument {
  paths?: Record<string, Record<string, unknown>>;
}

function routeKey(method: string, path: string): string {
  return `${method.toUpperCase()} ${path}`;
}

export function openApiRouteKeys(document: OpenApiDocument): Set<string> {
  const keys = new Set<string>();
  for (const [path, operations] of Object.entries(document.paths ?? {})) {
    for (const method of Object.keys(operations)) {
      if (httpMethods.has(method.toLowerCase())) keys.add(routeKey(method, path));
    }
  }
  return keys;
}

export function assertOpenApiContract(
  registeredRoutes: readonly Pick<RouteDefinition, "method" | "path">[],
  document: OpenApiDocument,
): void {
  const registered = new Set(registeredRoutes.map(({ method, path }) => routeKey(method, path)));
  const described = openApiRouteKeys(document);
  const missingFromOpenApi = [...registered].filter((key) => !described.has(key)).sort();
  const missingFromServer = [...described].filter((key) => !registered.has(key)).sort();

  if (missingFromOpenApi.length || missingFromServer.length) {
    const details = [
      missingFromOpenApi.length ? `missing from OpenAPI: ${missingFromOpenApi.join(", ")}` : "",
      missingFromServer.length ? `missing from server: ${missingFromServer.join(", ")}` : "",
    ].filter(Boolean).join("; ");
    throw new Error(`OpenAPI route contract mismatch (${details})`);
  }
}
