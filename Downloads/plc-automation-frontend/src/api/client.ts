import type { ApiRequestOptions, QueryParams } from "./types";



const DEFAULT_BASE_URL = "http://localhost:8000/api";
const DEFAULT_LANG = "en";
const DEFAULT_COUNTRY = "SG";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? DEFAULT_BASE_URL;

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

interface RequestConfig extends ApiRequestOptions {
  method?: HttpMethod;
  query?: QueryParams;
  body?: unknown;
  formData?: FormData;
  contentType?: string;
  parseAs?: "json" | "blob" | "text";
}

function toUrl(path: string, query?: RequestConfig["query"]) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (!query) {
    return url;
  }

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((entry) => {
        url.searchParams.append(key, String(entry));
      });
      return;
    }
    url.searchParams.set(key, String(value));
  });

  return url;
}

function buildHeaders(options: RequestConfig) {
  const headers = new Headers();
  // headers.set("Accept", "application/json");
  headers.set("lang", options.lang ?? DEFAULT_LANG);
  headers.set("country", options.country ?? DEFAULT_COUNTRY);

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  return headers;
}

async function parseResponse(response: Response, parseAs: RequestConfig["parseAs"]) {
  if (parseAs === "blob") {
    return response.blob();
  }

  if (parseAs === "text") {
    return response.text();
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

export async function apiRequest<TResponse>(path: string, config: RequestConfig = {}): Promise<TResponse> {
  const url = toUrl(path, config.query);
  const headers = buildHeaders(config);
  const method = config.method ?? "GET"; // GET by default if not specified

  const init: RequestInit = {
    method,
    headers,
  };

  if (config.formData) {
    init.body = config.formData;
  } else if (config.body !== undefined) {
    headers.set("Content-Type", config.contentType ?? "application/json");
    init.body = headers.get("Content-Type") === "application/json" ? JSON.stringify(config.body) : (config.body as BodyInit);
  }

  const response = await fetch(url.toString(), init);
  const responseData = await parseResponse(response, config.parseAs ?? "json");

  if (!response.ok) {
    const message = `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, responseData);
  }

  return responseData as TResponse;
}
