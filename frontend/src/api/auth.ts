import { api } from "./client";

export type User = {
  id: number;
  username: string;
  role: "VISITOR" | "ADMIN";
};

export type LoginResponse = {
  accessToken: string;
  user: User;
};

const TOKEN_KEY = "selfweb-auth-token";
const USER_KEY = "selfweb-auth-user";

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function saveAuth(token: string, user: User) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export const authApi = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const res = await api.post<LoginResponse>("/auth/login", { username, password });
    saveAuth(res.accessToken, res.user);
    return res;
  },

  getMe: (): Promise<User> => {
    const token = getStoredToken();
    return fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => {
      if (!r.ok) throw new Error("未登录");
      return r.json() as Promise<User>;
    });
  },

  logout: () => {
    clearAuth();
  },
};
