import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { apiError } from "./errors.js";
import { routes, type RouteDefinition, type RouteResponse } from "./routes.js";

function send(response: ServerResponse, result: RouteResponse): void {
  response.statusCode = result.status;
  response.setHeader("content-type", "application/json; charset=utf-8");
  for (const [name, value] of Object.entries(result.headers ?? {})) response.setHeader(name, value);
  if (result.body === undefined) {
    response.end();
    return;
  }
  response.end(JSON.stringify(result.body));
}

async function dispatch(request: IncomingMessage, response: ServerResponse, routeTable: readonly RouteDefinition[]): Promise<void> {
  let url: URL;
  try {
    url = new URL(request.url ?? "/", "http://localhost");
  } catch {
    send(response, { status: 400, body: { error: { code: "INVALID_REQUEST", message: "Request target is invalid", fields: ["url"] } } });
    return;
  }

  const pathMatches = routeTable.filter((route) => route.path === url.pathname);
  const route = pathMatches.find((candidate) => candidate.method === request.method?.toUpperCase());
  if (!route) {
    if (pathMatches.length) {
      send(response, {
        status: 405,
        headers: { allow: pathMatches.map(({ method }) => method).join(", ") },
        body: apiError("METHOD_NOT_ALLOWED", "Method is not allowed for this path", ["method"]),
      });
      return;
    }
    send(response, { status: 404, body: apiError("NOT_FOUND", "Route was not found", ["path"]) });
    return;
  }

  try {
    send(response, await route.handle(request, url));
  } catch {
    send(response, { status: 500, body: apiError("INTERNAL_ERROR", "An unexpected error occurred", []) });
  }
}

export function createHttpServer(routeTable: readonly RouteDefinition[] = routes): Server {
  return createServer((request, response) => {
    void dispatch(request, response, routeTable);
  });
}
