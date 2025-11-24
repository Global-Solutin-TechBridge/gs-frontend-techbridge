import { useEffect, useState, type JSX } from "react";
import type { Estagiario } from "../../types/Estagiario";
import { estagiariosService } from "../../api/estagiariosService";
import { useAuth } from "../../context/authContext";

export default function PerfilEstagiario(): JSX.Element {
  const { user } = useAuth();
  const [data, setData] = useState<Estagiario | null>(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState<Partial<Estagiario>>({});

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        setLoading(true);
        const res = await estagiariosService.getById(user.id);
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
      
      await estagiariosService.update(data.id, {
        nome: form.nome ?? data.nome,
        cpf: form.cpf ?? data.cpf,
        email: form.email ?? data.email,
        senha: "placeholder", 
        escolaridade: form.escolaridade ?? data.escolaridade,
        areaInteresse: form.areaInteresse ?? data.areaInteresse,
        sobre: form.sobre ?? data.sobre,
      });
      // reload
      const updated = await estagiariosService.getById(data.id);
      setData(updated);
      setForm(updated);
      setEditMode(false);
      alert("Perfil atualizado.");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      alert("Erro ao atualizar: " + (err.message || err));
    }
  };

  if (loading) return <div className="container mx-auto p-6">Carregando...</div>;
  if (!data) return <div className="container mx-auto p-6">Estagiário não encontrado.</div>;

  return (
    <section className="container mx-auto py-8">
      <div className="bg-white dark:bg-[#0b0b1a] p-6 rounded shadow max-w-3xl mx-auto">
        <div className="flex items-center gap-6">
          <img src="/assets/user-placeholder.jpg" alt="avatar" className="w-24 h-24 rounded-full object-cover" />
          <div>
            <h2 className="text-2xl font-semibold">{data.nome}</h2>
            <p>RM: {data.id}</p>
            <p className="text-sm text-gray-500 dark:text-gray-300">Área de interesse: {data.areaInteresse}</p>
          </div>
        </div>

        <div className="mt-6">
          {!editMode ? (
            <>
              <p className="mb-2"><strong>Email:</strong> {data.email}</p>
              <p className="mb-2"><strong>Escolaridade:</strong> {data.escolaridade}</p>
              <p className="mb-2"><strong>Sobre:</strong> {data.sobre}</p>
              <div className="mt-4">
                <button onClick={() => setEditMode(true)} className="px-4 py-2 rounded bg-brand-500 text-white">Editar perfil</button>
              </div>
            </>
          ) : (
            <div className="grid gap-3">
              <input value={form.nome ?? ""} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="p-2 border rounded" />
              <input value={form.email ?? ""} onChange={(e) => setForm({ ...form, email: e.target.value })} className="p-2 border rounded" />
              <input value={form.escolaridade ?? ""} onChange={(e) => setForm({ ...form, escolaridade: e.target.value })} className="p-2 border rounded" />
              <textarea value={form.sobre ?? ""} onChange={(e) => setForm({ ...form, sobre: e.target.value })} className="p-2 border rounded" />
              <div className="flex gap-2">
                <button onClick={save} className="px-4 py-2 rounded bg-brand-500 text-white">Salvar</button>
                <button onClick={() => { setEditMode(false); setForm(data); }} className="px-4 py-2 rounded border">Cancelar</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
