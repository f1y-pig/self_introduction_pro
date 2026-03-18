import { env } from '../config/env'

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export class HttpError extends Error {
  status: number
  url: string

  constructor(message: string, opts: { status: number; url: string }) {
    super(message)
    this.name = 'HttpError'
    this.status = opts.status
    this.url = opts.url
  }
}

export async function requestJson<T>(
  path: string,
  options: {
    method?: HttpMethod
    body?: unknown
    headers?: Record<string, string>
  } = {},
): Promise<T> {
  const url = env.apiBaseUrl ? `${env.apiBaseUrl}${path}` : path
  const method = options.method ?? 'GET'

  const res = await fetch(url, {
    method,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers ?? {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!res.ok) {
    throw new HttpError(`Request failed: ${res.status} ${res.statusText}`, {
      status: res.status,
      url,
    })
  }

  return (await res.json()) as T
}

