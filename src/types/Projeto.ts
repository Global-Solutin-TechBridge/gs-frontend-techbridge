export interface Projeto {
  id: number;
  idContratante: number;
  nome: string;
  descricao: string;
  areaAtuacao: string;
  duracao: string;
  remuneracao: number;
  dataPublicacao: string;
  status: string; // vem da API
}

export interface CreateProjetoDTO {
  idContratante: number;
  nome: string;
  descricao: string;
  areaAtuacao: string;
  duracao: string;
  remuneracao: number;
}

export type UpdateProjetoDTO = Partial<CreateProjetoDTO>;
