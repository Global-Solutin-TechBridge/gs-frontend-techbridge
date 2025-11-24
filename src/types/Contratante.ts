export interface Contratante {
  id: number;
  nome: string;
  cnpj: string;
  email: string;
  areaAtuacao: string;
  sobre: string;
  dataCadastro: string;
}

export interface CreateContratanteDTO {
  nome: string;
  cnpj: string;
  email: string;
  senha: string;
  areaAtuacao: string;
  sobre: string;
}

export type UpdateContratanteDTO = CreateContratanteDTO;
