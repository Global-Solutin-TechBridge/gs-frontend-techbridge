import { apiRequest } from "../services/api";
import type { Curso, CreateCursoDTO, UpdateCursoDTO } from "../types/Curso";

export const cursosService = {
  getAll: () => apiRequest<Curso[]>("/cursos"),
  getById: (id: number) => apiRequest<Curso>(`/cursos/${id}`),
  create: (payload: CreateCursoDTO) => apiRequest<Curso>("/cursos", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: number, payload: UpdateCursoDTO) => apiRequest<Curso>(`/cursos/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: number) => apiRequest<string>(`/cursos/${id}`, { method: "DELETE" })
};
