import { api } from "./client";

export type Message = {
  id: number;
  name: string;
  content: string;
  role: string;
  createdAt: string;
};

export type CreateMessage = Pick<Message, "name" | "content" | "role">;

export const messagesApi = {
  getAll: (limit = 50) => api.get<Message[]>(`/messages?limit=${limit}`),
  getOne: (id: number) => api.get<Message>(`/messages/${id}`),
  create: (data: CreateMessage) => api.post<Message>("/messages", data),
  delete: (id: number) => api.delete<void>(`/messages/${id}`),
};
