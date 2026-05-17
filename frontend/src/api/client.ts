import { getStoredToken, clearAuth } from "./auth";

const BASE_URL = "/api";

async function request<T>(
  path: string,
  options?: RequestInit,
  isFormData?: boolean,
): Promise<T> {
  const token = getStoredToken();

  const headers: Record<string, string> = {
    ...(options?.headers as Record<string, string> | undefined),
  };

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (res.status === 401 || res.status === 403) {
    clearAuth();
    window.dispatchEvent(new Event("auth-expired"));
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "请求失败" }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown, isFormData?: boolean) =>
    request<T>(path, { method: "POST", body: isFormData ? (body as BodyInit) : body ? JSON.stringify(body) : undefined }, isFormData),
  put: <T>(path: string, body: unknown, isFormData?: boolean) =>
    request<T>(path, { method: "PUT", body: isFormData ? (body as BodyInit) : JSON.stringify(body) }, isFormData),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};
