/**
 * Generic API client for the Starter backend.
 *
 * `VITE_API_BASE_URL` must be set in `.env.local`, e.g.:
 *   VITE_API_BASE_URL=https://api.example.com/v1
 *
 * Obtain a Clerk token before making authenticated requests:
 *   const token = await getToken({ template: 'starter' });
 */

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string) ?? '';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly path: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }
  get isForbidden(): boolean {
    return this.status === 403;
  }
  get isNotFound(): boolean {
    return this.status === 404;
  }
  get isServerError(): boolean {
    return this.status >= 500;
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type QueryParamValue = string | number | boolean;

export type RequestOptions<TBody = unknown> = {
  method?: HttpMethod;
  token?: string;
  body?: TBody;
  params?: Record<string, QueryParamValue | null | undefined>;
  headers?: Record<string, string>;
};

async function request<TResponse, TBody = unknown>(
  path: string,
  options: RequestOptions<TBody> = {},
): Promise<TResponse> {
  const {
    method = 'GET',
    token,
    body,
    params,
    headers: customHeaders,
  } = options;

  const qs = buildQueryString(params);
  const headers = new Headers(customHeaders);
  headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(`${BASE_URL}${path}${qs}`, {
    body: body !== undefined ? JSON.stringify(body) : undefined,
    headers,
    method,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new ApiError(res.status, path, `[${res.status}] ${path}: ${text}`);
  }

  if (res.status === 204) return undefined as TResponse;

  return (await res.json()) as Promise<TResponse>;
}

function get<TResponse>(
  path: string,
  options?: Omit<RequestOptions, 'method' | 'body'>,
) {
  return request<TResponse>(path, { ...options, method: 'GET' });
}

function post<TResponse, TBody = unknown>(
  path: string,
  options?: Omit<RequestOptions<TBody>, 'method'>,
) {
  return request<TResponse, TBody>(path, { ...options, method: 'POST' });
}

function patch<TResponse, TBody = unknown>(
  path: string,
  options?: Omit<RequestOptions<TBody>, 'method'>,
) {
  return request<TResponse, TBody>(path, { ...options, method: 'PATCH' });
}

function put<TResponse, TBody = unknown>(
  path: string,
  options?: Omit<RequestOptions<TBody>, 'method'>,
) {
  return request<TResponse, TBody>(path, { ...options, method: 'PUT' });
}

function del<TResponse>(
  path: string,
  options?: Omit<RequestOptions, 'method' | 'body'>,
) {
  return request<TResponse>(path, { ...options, method: 'DELETE' });
}

function buildQueryString(params: RequestOptions['params']): string {
  if (!params) return '';
  const entries = Object.entries(params).filter(
    (entry): entry is [string, QueryParamValue] => entry[1] != null,
  );
  if (entries.length === 0) return '';
  return `?${new URLSearchParams(entries.map(([k, v]) => [k, String(v)]))}`;
}

export const clientApi = {
  delete: del,
  get,
  patch,
  post,
  put,
} as const;
