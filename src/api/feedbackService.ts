import { apiRequest } from "../services/api";
import type { Feedback, CreateFeedbackDTO, UpdateFeedbackDTO } from "../types/Feedback";

export const feedbackService = {
  getAll: () => apiRequest<Feedback[]>("/feedbacks"),
  getById: (id: number) => apiRequest<Feedback>(`/feedbacks/${id}`),
  create: (payload: CreateFeedbackDTO) => apiRequest<Feedback>("/feedbacks", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: number, payload: UpdateFeedbackDTO) => apiRequest<Feedback>(`/feedbacks/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: number) => apiRequest<string>(`/feedbacks/${id}`, { method: "DELETE" })
};
