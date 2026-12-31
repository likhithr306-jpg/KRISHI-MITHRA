const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? '/api'
    : 'https://krishi-mithra.onrender.com/api');

interface ApiOptions {
  method?: 'GET' | 'POST' | 'DELETE';
  body?: unknown;
  authenticated?: boolean;
}

export async function apiRequest<T>(
  path: string,
  { method = 'GET', body, authenticated = false }: ApiOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (authenticated) {
    const token = window.localStorage.getItem('token');
    if (!token) throw new Error('Please sign in to continue.');
    headers.Authorization = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(12_000),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new Error('Request timed out after 12 seconds.');
    }
    throw error;
  }

  let payload: {
    message?: string;
    error?: string;
  } & T;
  try {
    payload = await response.json() as typeof payload;
  } catch {
    if (!response.ok) {
      throw new Error(`Request failed (HTTP ${response.status}).`);
    }
    throw new Error('The server returned an invalid response.');
  }

  if (!response.ok) {
    const message = payload.message || payload.error || 'Request failed.';
    throw new Error(`${message} (HTTP ${response.status}).`);
  }
  return payload;
}
