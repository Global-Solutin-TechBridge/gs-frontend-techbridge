import { apiRequest } from "../services/api";
import type { Contratante, CreateContratanteDTO, UpdateContratanteDTO } from "../types/Contratante";

export const contratantesService = {
  getAll: () => apiRequest<Contratante[]>("/contratantes"),
  getById: (id: number) => apiRequest<Contratante>(`/contratantes/${id}`),
  create: (payload: CreateContratanteDTO) => apiRequest<Contratante>("/contratantes", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: number, payload: UpdateContratanteDTO) => apiRequest<Contratante>(`/contratantes/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: number) => apiRequest<string>(`/contratantes/${id}`, { method: "DELETE" })
};
