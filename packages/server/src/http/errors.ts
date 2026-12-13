export interface ApiError {
  error: {
    code: "INVALID_REQUEST" | "NOT_FOUND" | "METHOD_NOT_ALLOWED" | "INTERNAL_ERROR";
    message: string;
    fields: string[];
  };
}

export function invalidRequest(fields: string[]): ApiError {
  return apiError("INVALID_REQUEST", "Request format is invalid", fields);
}

export function apiError(code: ApiError["error"]["code"], message: string, fields: string[]): ApiError {
  return {
    error: {
      code,
      message,
      fields: [...new Set(fields)].sort(),
    },
  };
}
