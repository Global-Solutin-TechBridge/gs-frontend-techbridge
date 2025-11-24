export interface Feedback {
  id: number;
  idEstagiario: number;
  idContratante: number;
  idProjeto: number;
  nota: number;
  comentario: string;
  dataAvaliacao: string;
}

export interface CreateFeedbackDTO {
  idEstagiario: number;
  idContratante: number;
  idProjeto: number;
  nota: number;
  comentario: string;
}

export type UpdateFeedbackDTO = CreateFeedbackDTO;
