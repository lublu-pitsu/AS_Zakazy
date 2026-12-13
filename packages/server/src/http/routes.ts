import type { IncomingMessage } from "node:http";
import { invalidRequest } from "./errors.js";

export interface RouteResponse {
  status: number;
  body?: unknown;
  headers?: Record<string, string>;
}

export interface RouteDefinition {
  method: string;
  path: string;
  handle(request: IncomingMessage, url: URL): RouteResponse | Promise<RouteResponse>;
}

const healthRoute: RouteDefinition = {
  method: "GET",
  path: "/health",
  handle(_request, url) {
    const invalidFields: string[] = [];
    for (const key of url.searchParams.keys()) {
      if (key !== "verbose") invalidFields.push(key);
    }

    const verboseValues = url.searchParams.getAll("verbose");
    if (verboseValues.length > 1 || (verboseValues.length === 1 && !["true", "false"].includes(verboseValues[0]))) {
      invalidFields.push("verbose");
    }
    if (invalidFields.length > 0) {
      return { status: 400, body: invalidRequest(invalidFields) };
    }

    const verbose = verboseValues[0] === "true";
    return {
      status: 200,
      body: verbose ? { status: "ok", timestamp: new Date().toISOString() } : { status: "ok" },
    };
  },
};

export const routes: readonly RouteDefinition[] = [healthRoute];
