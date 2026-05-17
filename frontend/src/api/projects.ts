import { api } from "./client";

export type Project = {
  id: number;
  title: string;
  summary: string;
  stack: string[];
  outcome: string;
  linkLabel: string;
  linkHref: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateProject = Omit<Project, "id" | "createdAt" | "updatedAt">;
export type UpdateProject = Partial<CreateProject>;

export const projectsApi = {
  getAll: () => api.get<Project[]>("/projects"),
  getOne: (id: number) => api.get<Project>(`/projects/${id}`),
  create: (data: CreateProject) => api.post<Project>("/projects", data),
  update: (id: number, data: UpdateProject) => api.put<Project>(`/projects/${id}`, data),
  delete: (id: number) => api.delete<void>(`/projects/${id}`),
};
