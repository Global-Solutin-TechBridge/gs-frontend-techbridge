export interface Inscricao {
  id: number;
  idProjeto: number;
  idContratante: number;
  idEstagiario: number;
  status: string;
}

export interface CreateInscricaoDTO {
  idProjeto: number;
  idContratante: number;
  idEstagiario: number;
  status: string;
}

export type UpdateInscricaoDTO = CreateInscricaoDTO;
