import { apiRequest } from "../services/api";
import type { Projeto, CreateProjetoDTO, UpdateProjetoDTO } from "../types/Projeto";

export const projetosService = {
  getAll: () => apiRequest<Projeto[]>("/projetos"),
  getById: (id: number) => apiRequest<Projeto>(`/projetos/${id}`),
  create: (payload: CreateProjetoDTO) => apiRequest<Projeto>("/projetos", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: number, payload: UpdateProjetoDTO) => apiRequest<Projeto>(`/projetos/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: number) => apiRequest<string>(`/projetos/${id}`, { method: "DELETE" })
};
