import { api } from "./client";

export interface WorkExperience {
  id: number;
  companyName: string;
  position: string;
  companyLogo: string;
  content: string[];
  startYear: number;
  endYear: number;
  createdAt: string;
  updatedAt: string;
}

export const workExperienceApi = {
  getAll: () => api.get<WorkExperience[]>("/work-experience"),

  getOne: (id: number) => api.get<WorkExperience>(`/work-experience/${id}`),

  create: (formData: FormData) =>
    api.post<WorkExperience>("/work-experience", formData, true),

  update: (id: number, formData: FormData) =>
    api.put<WorkExperience>(`/work-experience/${id}`, formData, true),

  delete: (id: number) => api.delete<void>(`/work-experience/${id}`),
};
