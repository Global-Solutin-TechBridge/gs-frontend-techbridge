import  { useEffect, useState, type JSX } from "react";
import { projetosService } from "../../api/projetosService";
import type { Projeto } from "../../types/Projeto";
import ProjetoCard from "../../components/ProjetoCard";
import { inscricoesService } from "../../api/inscricoesService";
import { useAuth } from "../../context/authContext";

export default function ProjetosEstagiario(): JSX.Element {
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const list = await projetosService.getAll();
        setProjetos(list);
      } catch (e) {
        console.error(e);
        alert("Erro ao buscar projetos.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const inscrever = async (projetoId: number) => {
    if (!user) return alert("Faça login como estagiário.");
    try {
      await inscricoesService.create({
        idProjeto: projetoId,
        idContratante: 0, 
        idEstagiario: user.id,
        status: "pendente",
      });
      alert("Inscrição enviada.");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      alert("Erro ao inscrever: " + (err.message || err));
    }
  };

  if (loading) return <div className="container mx-auto p-6">Carregando projetos...</div>;

  return (
    <section className="container mx-auto py-10">
      <h1 className="text-2xl font-semibold mb-6">Projetos Disponíveis</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projetos.map((p) => (
          <div key={p.id}>
            <ProjetoCard projeto={p} />
            <div className="mt-2">
              <button onClick={() => inscrever(p.id)} className="px-3 py-1 rounded bg-brand-500 text-white">Inscrever</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
