import { api } from "./client";

export interface Education {
  id: number;
  schoolName: string;
  major: string;
  schoolLogo: string;
  content: string[];
  startYear: number;
  endYear: number;
  degree: string;
  createdAt: string;
  updatedAt: string;
}

export const educationApi = {
  getAll: () => api.get<Education[]>("/education"),

  getOne: (id: number) => api.get<Education>(`/education/${id}`),

  create: (formData: FormData) =>
    api.post<Education>("/education", formData, true),

  update: (id: number, formData: FormData) =>
    api.put<Education>(`/education/${id}`, formData, true),

  delete: (id: number) => api.delete<void>(`/education/${id}`),
};
