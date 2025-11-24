export interface Curso {
  id: number;
  nome: string;
  descricao: string;
  cargaHoraria: number;
  areaAtuacao: string;
  plataforma: string;
  link: string;
  dificuldade: string;
}

export interface CreateCursoDTO {
  nome: string;
  descricao: string;
  cargaHoraria: number;
  areaAtuacao: string;
  plataforma: string;
  link: string;
  dificuldade: string;
}

export type UpdateCursoDTO = CreateCursoDTO;
