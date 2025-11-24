import { useEffect, useState, type JSX } from "react";
import { projetosService } from "../../api/projetosService";
import type { Projeto, CreateProjetoDTO } from "../../types/Projeto";
import { useAuth } from "../../context/authContext";

export default function ProjetosEmpresa(): JSX.Element {
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [loading, setLoading] = useState(true);

  // Agora o form nunca será null → já começa estruturado
  const [form, setForm] = useState<CreateProjetoDTO>({
    nome: "",
    areaAtuacao: "",
    duracao: "",
    remuneracao: 0,
    descricao: "",
    idContratante: 0
  });

  const { user } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const all = await projetosService.getAll();
        const filtered = user ? all.filter((p) => p.idContratante === user.id) : all;
        setProjetos(filtered);
      } catch (e) {
        console.error(e);
        alert("Erro ao buscar projetos.");
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const create = async () => {
    if (!user) return alert("Faça login como empresa.");

    try {
      const payload: CreateProjetoDTO = {
        ...form,
        idContratante: user.id,
      };

      const novo = await projetosService.create(payload);
      setProjetos((prev) => [novo, ...prev]);

      // limpa o form
      setForm({
        nome: "",
        areaAtuacao: "",
        duracao: "",
        remuneracao: 0,
        descricao: "",
        idContratante: 0,
      });

      alert("Projeto criado.");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert("Erro ao criar projeto.");
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Excluir projeto?")) return;
    try {
      await projetosService.remove(id);
      setProjetos((prev) => prev.filter((p) => p.id !== id));
      alert("Projeto excluído.");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert("Erro ao excluir.");
    }
  };

  return (
    <section className="container mx-auto py-10">
      <h1 className="text-2xl font-semibold mb-6">Meus Projetos</h1>

      {/* Formulário */}
      <div className="bg-white dark:bg-[#0b0b1a] p-4 rounded shadow mb-6">
        <h2 className="font-semibold mb-2">Criar novo projeto</h2>

        <div className="grid gap-2">
          <input
            placeholder="Nome"
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
            className="p-2 border rounded"
          />

          <input
            placeholder="Área de atuação"
            value={form.areaAtuacao}
            onChange={(e) => setForm({ ...form, areaAtuacao: e.target.value })}
            className="p-2 border rounded"
          />

          <input
            placeholder="Duração"
            value={form.duracao}
            onChange={(e) => setForm({ ...form, duracao: e.target.value })}
            className="p-2 border rounded"
          />

          <input
            placeholder="Remuneração"
            type="number"
            value={form.remuneracao}
            onChange={(e) =>
              setForm({ ...form, remuneracao: Number(e.target.value) })
            }
            className="p-2 border rounded"
          />

          <textarea
            placeholder="Descrição"
            value={form.descricao}
            onChange={(e) => setForm({ ...form, descricao: e.target.value })}
            className="p-2 border rounded"
          />

          <div className="flex gap-2">
            <button
              onClick={create}
              className="px-4 py-2 rounded bg-brand-700 text-white"
            >
              Criar
            </button>
            <button
              onClick={() =>
                setForm({
                  nome: "",
                  areaAtuacao: "",
                  duracao: "",
                  remuneracao: 0,
                  descricao: "",
                  idContratante: 0,
                })
              }
              className="px-4 py-2 rounded border"
            >
              Limpar
            </button>
          </div>
        </div>
      </div>

      {/* Listagem */}
      <div className="grid gap-4">
        {projetos.length === 0 && <p>Nenhum projeto.</p>}

        {projetos.map((p) => (
          <div
            key={p.id}
            className="bg-white dark:bg-[#0b0b1a] p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{p.nome}</h3>
              <p className="text-sm">{p.descricao}</p>
              <small className="text-xs text-gray-500">
                Status: {p.status}
              </small>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => remove(p.id)}
                className="px-3 py-1 rounded border"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
