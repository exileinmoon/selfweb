import { api } from "./client";

export type LogEntry = {
  id: number;
  title: string;
  category: string;
  date: string;
  summary: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type CreateLog = Omit<LogEntry, "id" | "createdAt" | "updatedAt">;
export type UpdateLog = Partial<CreateLog>;

export const logsApi = {
  getAll: () => api.get<LogEntry[]>("/logs"),
  getOne: (id: number) => api.get<LogEntry>(`/logs/${id}`),
  create: (data: CreateLog) => api.post<LogEntry>("/logs", data),
  update: (id: number, data: UpdateLog) => api.put<LogEntry>(`/logs/${id}`, data),
  delete: (id: number) => api.delete<void>(`/logs/${id}`),
};
