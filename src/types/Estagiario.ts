export interface Estagiario {
  id: number;
  nome: string;
  cpf: string;
  email: string;
  escolaridade: string;
  areaInteresse: string;
  sobre: string;
  dataCadastro: string;
}

export interface CreateEstagiarioDTO {
  nome: string;
  cpf: string;
  email: string;
  senha: string;
  escolaridade: string;
  areaInteresse: string;
  sobre: string;
}

export type UpdateEstagiarioDTO = CreateEstagiarioDTO;
