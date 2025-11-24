import { useEffect, useState, type JSX } from "react";
import { inscricoesService } from "../../api/inscricoesService";
import type { Inscricao } from "../../types/Inscricao";
import { useAuth } from "../../context/authContext";
import { projetosService } from "../../api/projetosService";
import type { Projeto } from "../../types/Projeto";

export default function InscricoesEstagiario(): JSX.Element {
  const { user } = useAuth();
  const [inscricoes, setInscricoes] = useState<Inscricao[]>([]);
  const [projetosMap, setProjetosMap] = useState<Record<number, Projeto>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        setLoading(true);
        const all = await inscricoesService.getAll();
        const mine = all.filter(i => i.idEstagiario === user.id);
        setInscricoes(mine);

        // carregar projetos usados
        const projetos = await projetosService.getAll();
        const map: Record<number, Projeto> = {};
        projetos.forEach(p => (map[p.id] = p));
        setProjetosMap(map);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const cancel = async (id: number) => {
    if (!confirm("Cancelar inscrição?")) return;
    try {
      await inscricoesService.remove(id);
      setInscricoes(prev => prev.filter(p => p.id !== id));
      alert("Inscrição cancelada.");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert("Erro ao cancelar.");
    }
  };

  if (!user) return <div className="container mx-auto p-6">Faça login como estagiário.</div>;
  if (loading) return <div className="container mx-auto p-6">Carregando...</div>;

  return (
    <section className="container mx-auto py-10">
      <h1 className="text-2xl font-semibold mb-6">Minhas Inscrições</h1>
      <div className="grid gap-4">
        {inscricoes.length === 0 && <p>Nenhuma inscrição encontrada.</p>}
        {inscricoes.map(i => (
          <div key={i.id} className="bg-white dark:bg-[#0b0b1a] p-4 rounded shadow flex justify-between items-center">
            <div>
              <h3 className="font-semibold">{projetosMap[i.idProjeto]?.nome ?? `Projeto #${i.idProjeto}`}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Status: {i.status}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => cancel(i.id)} className="px-3 py-1 rounded border">Cancelar</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
