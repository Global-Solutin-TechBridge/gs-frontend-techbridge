import type { Projeto } from "../types/Projeto";
import { formatDate } from "../utils/formatDate";
import { projetoStatusLabel } from "../utils/statusMap";
import { Link } from "react-router-dom";

export default function ProjetoCard({ projeto }: { projeto: Projeto }) {
  const status = projetoStatusLabel(projeto.status);
  return (
    <article className="bg-white dark:bg-[#0b0b1a] rounded-lg shadow p-4">
      <h3 className="text-lg font-semibold">{projeto.nome}</h3>
      <p className="text-sm mt-2">{projeto.descricao.slice(0, 120)}...</p>
      <div className="flex items-center justify-between mt-4">
        <small className="text-xs">Publicado: {formatDate(projeto.dataPublicacao)}</small>
        <div className={`px-2 py-1 rounded text-xs ${status.color}`}>{status.label}</div>
      </div>
      <div className="mt-3 flex gap-2">
        <Link to={`/projetos/${projeto.id}`} className="text-sm underline">Ver detalhes</Link>
        <Link to="/estagiario/projetos" className="text-sm underline">Inscrever</Link>
      </div>
    </article>
  );
}
