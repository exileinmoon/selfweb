import { api } from "./client";

export interface SocialLink {
  id: number;
  label: string;
  url: string;
  sortOrder: number;
}

export const socialLinksApi = {
  getAll: () => api.get<SocialLink[]>("/social-links"),
  create: (data: { label: string; url: string; sortOrder?: number }) =>
    api.post<SocialLink>("/social-links", data),
  update: (id: number, data: Partial<SocialLink>) =>
    api.put<SocialLink>(`/social-links/${id}`, data),
  delete: (id: number) => api.delete<void>(`/social-links/${id}`),
};
