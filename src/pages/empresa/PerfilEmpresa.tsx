import { useEffect, useState, type JSX } from "react";
import type { Contratante } from "../../types/Contratante";
import { contratantesService } from "../../api/contratantesService";
import { useAuth } from "../../context/authContext";

export default function PerfilEmpresa(): JSX.Element {
  const { user } = useAuth();
  const [data, setData] = useState<Contratante | null>(null);
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState<Partial<Contratante>>({});

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        setLoading(true);
        const res = await contratantesService.getById(user.id);
        setData(res);
        setForm(res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const save = async () => {
    if (!data) return;
    try {
      await contratantesService.update(data.id, {
        nome: form.nome ?? data.nome,
        cnpj: form.cnpj ?? data.cnpj,
        email: form.email ?? data.email,
        senha: "placeholder",
        areaAtuacao: form.areaAtuacao ?? data.areaAtuacao,
        sobre: form.sobre ?? data.sobre,
      });
      const updated = await contratantesService.getById(data.id);
      setData(updated);
      setForm(updated);
      setEdit(false);
      alert("Perfil atualizado.");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert("Erro ao atualizar.");
    }
  };

  if (!user) return <div className="container mx-auto p-6">Faça login como empresa.</div>;
  if (loading) return <div className="container mx-auto p-6">Carregando...</div>;
  if (!data) return <div className="container mx-auto p-6">Empresa não encontrada.</div>;

  return (
    <section className="container mx-auto py-8">
      <div className="bg-white dark:bg-[#0b0b1a] p-6 rounded shadow max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold">{data.nome}</h2>
        <p className="text-sm">CNPJ: {data.cnpj}</p>
        <p className="mt-2">{data.sobre}</p>

        <div className="mt-4">
          {!edit ? (
            <button onClick={() => setEdit(true)} className="px-4 py-2 rounded bg-brand-700 text-white">Editar</button>
          ) : (
            <div className="grid gap-3">
              <input value={form.nome ?? ""} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="p-2 border rounded" />
              <input value={form.email ?? ""} onChange={(e) => setForm({ ...form, email: e.target.value })} className="p-2 border rounded" />
              <textarea value={form.sobre ?? ""} onChange={(e) => setForm({ ...form, sobre: e.target.value })} className="p-2 border rounded" />
              <div className="flex gap-2">
                <button onClick={save} className="px-4 py-2 rounded bg-brand-700 text-white">Salvar</button>
                <button onClick={() => { setEdit(false); setForm(data); }} className="px-4 py-2 rounded border">Cancelar</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
