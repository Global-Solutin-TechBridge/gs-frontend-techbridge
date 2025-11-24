import { useEffect, useState, type JSX } from "react";
import { inscricoesService } from "../../api/inscricoesService";
import type { Inscricao } from "../../types/Inscricao";
import { useAuth } from "../../context/authContext";
import { estagiariosService } from "../../api/estagiariosService";
import type { Estagiario } from "../../types/Estagiario";

export default function InscricoesEmpresa(): JSX.Element {
  const { user } = useAuth();
  const [inscricoes, setInscricoes] = useState<Inscricao[]>([]);
  const [estagiariosMap, setEstagiariosMap] = useState<Record<number, Estagiario>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const all = await inscricoesService.getAll();
        // filtrar por contratante logado:
        const mine = user ? all.filter(i => i.idContratante === user.id) : [];
        setInscricoes(mine);

        const ests = await estagiariosService.getAll();
        const map: Record<number, Estagiario> = {};
        ests.forEach(e => (map[e.id] = e));
        setEstagiariosMap(map);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const decide = async (insc: Inscricao, accept: boolean) => {
    try {
      const newStatus = accept ? "aceito" : "recusado";
      await inscricoesService.update(insc.id, { ...insc, status: newStatus });
      setInscricoes(prev => prev.map(p => (p.id === insc.id ? { ...p, status: newStatus } : p)));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert("Erro ao processar inscrição.");
    }
  };

  if (!user) return <div className="container mx-auto p-6">Faça login como empresa.</div>;
  if (loading) return <div className="container mx-auto p-6">Carregando...</div>;

  return (
    <section className="container mx-auto py-10">
      <h1 className="text-2xl font-semibold mb-6">Inscrições Recebidas</h1>
      <div className="grid gap-4">
        {inscricoes.length === 0 && <p>Nenhuma inscrição encontrada.</p>}
        {inscricoes.map(i => (
          <div key={i.id} className="bg-white dark:bg-[#0b0b1a] p-4 rounded shadow flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Estagiário: {estagiariosMap[i.idEstagiario]?.nome ?? i.idEstagiario}</h3>
              <p className="text-sm">Status: {i.status}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => decide(i, true)} className="px-3 py-1 rounded bg-green-100">Aceitar</button>
              <button onClick={() => decide(i, false)} className="px-3 py-1 rounded bg-red-100">Recusar</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
