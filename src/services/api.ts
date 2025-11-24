const BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${BASE}${path}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  const init: RequestInit = {
    headers: { "Content-Type": "application/json" },
    signal: controller.signal,
    ...options
  };

  try {
    const res = await fetch(url, init);
    clearTimeout(timeout);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Request failed with status ${res.status}`);
    }
    // if no content
    if (res.status === 204) {
      return {} as T;
    }
    const data = await res.json();
    return data as T;
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}
