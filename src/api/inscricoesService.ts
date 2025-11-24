import { apiRequest } from "../services/api";
import type { Inscricao, CreateInscricaoDTO, UpdateInscricaoDTO } from "../types/Inscricao";

export const inscricoesService = {
  getAll: () => apiRequest<Inscricao[]>("/inscricao"),
  getById: (id: number) => apiRequest<Inscricao>(`/inscricao/${id}`),
  create: (payload: CreateInscricaoDTO) => apiRequest<Inscricao>("/inscricao", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: number, payload: UpdateInscricaoDTO) => apiRequest<Inscricao>(`/inscricao/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: number) => apiRequest<string>(`/inscricao/${id}`, { method: "DELETE" })
};
