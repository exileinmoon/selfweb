import { api } from "./client";

export interface Skill {
  id: number;
  name: string;
  category: string;
  description: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateSkill = Omit<Skill, "id" | "createdAt" | "updatedAt">;
export type UpdateSkill = Partial<CreateSkill>;

export const skillsApi = {
  getAll: () => api.get<Skill[]>("/skills"),
  getOne: (id: number) => api.get<Skill>(`/skills/${id}`),
  create: (data: CreateSkill) => api.post<Skill>("/skills", data),
  update: (id: number, data: UpdateSkill) => api.put<Skill>(`/skills/${id}`, data),
  delete: (id: number) => api.delete<void>(`/skills/${id}`),
};
