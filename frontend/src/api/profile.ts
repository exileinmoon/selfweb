import { api } from "./client";

export interface Profile {
  id: number;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export const profileApi = {
  getAll: () => api.get<Profile[]>("/profile"),

  getOne: (id: number) => api.get<Profile>(`/profile/${id}`),

  create: (formData: FormData) =>
    api.post<Profile>("/profile", formData, true),

  update: (id: number, formData: FormData) =>
    api.put<Profile>(`/profile/${id}`, formData, true),

  delete: (id: number) => api.delete<void>(`/profile/${id}`),
};
