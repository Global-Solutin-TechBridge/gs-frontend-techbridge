import { apiRequest } from "../services/api";
import type { Estagiario, CreateEstagiarioDTO, UpdateEstagiarioDTO } from "../types/Estagiario";

export const estagiariosService = {
  getAll: () => apiRequest<Estagiario[]>("/estagiarios"),
  getById: (id: number) => apiRequest<Estagiario>(`/estagiarios/${id}`),
  create: (payload: CreateEstagiarioDTO) => apiRequest<Estagiario>("/estagiarios", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: number, payload: UpdateEstagiarioDTO) => apiRequest<Estagiario>(`/estagiarios/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: number) => apiRequest<string>(`/estagiarios/${id}`, { method: "DELETE" })
};
