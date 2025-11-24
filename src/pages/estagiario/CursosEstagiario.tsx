import  { useEffect, useState, type JSX } from "react";
import { cursosService } from "../../api/cursosService";
import type { Curso } from "../../types/Curso";

export default function CursosEstagiario(): JSX.Element {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const all = await cursosService.getAll();
        setCursos(all);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = cursos.filter(c => !filtro || c.areaAtuacao.toLowerCase().includes(filtro.toLowerCase()));

  if (loading) return <div className="container mx-auto p-6">Carregando cursos...</div>;

  return (
    <section className="container mx-auto py-10">
      <h1 className="text-2xl font-semibold mb-6">Cursos Disponíveis</h1>
      <div className="mb-4">
        <input placeholder="Filtrar por área" value={filtro} onChange={(e) => setFiltro(e.target.value)} className="p-2 border rounded" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map(c => (
          <article key={c.id} className="bg-white dark:bg-[#0b0b1a] p-4 rounded shadow">
            <h3 className="font-semibold">{c.nome}</h3>
            <p className="text-sm">{c.descricao.slice(0, 120)}...</p>
            <div className="mt-2 text-sm">
              <span className="mr-2">Carga: {c.cargaHoraria}h</span>
              <a className="underline" href={c.link} target="_blank" rel="noreferrer">Acessar</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
