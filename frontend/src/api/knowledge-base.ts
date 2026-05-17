import { api } from "./client";

export type KnowledgeEntry = {
  id: number;
  keywords: string[];
  answer: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateKnowledge = Pick<KnowledgeEntry, "keywords" | "answer">;
export type UpdateKnowledge = Partial<CreateKnowledge>;

export const knowledgeBaseApi = {
  getAll: () => api.get<KnowledgeEntry[]>("/knowledge-base"),
  getOne: (id: number) => api.get<KnowledgeEntry>(`/knowledge-base/${id}`),
  create: (data: CreateKnowledge) => api.post<KnowledgeEntry>("/knowledge-base", data),
  update: (id: number, data: UpdateKnowledge) => api.put<KnowledgeEntry>(`/knowledge-base/${id}`, data),
  delete: (id: number) => api.delete<void>(`/knowledge-base/${id}`),
};
