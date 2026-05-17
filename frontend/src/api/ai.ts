import { api } from "./client";

export interface AiStatus {
  mode: "rag" | "keyword";
  model?: string;
  docCount: number;
}

export const aiApi = {
  ask: (question: string) =>
    api.post<{ answer: string }>("/ai/ask", { question }),

  getStatus: () => api.get<AiStatus>("/ai/status"),
};
