import React, { useState, type JSX } from "react";

export default function Contato(): JSX.Element {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOk(null);
    setErr(null);
    try {
      await new Promise((r) => setTimeout(r, 700));
      setOk("Mensagem enviada — retornaremos por e-mail em breve.");
      setNome(""); setEmail(""); setMensagem("");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      setErr("Erro ao enviar mensagem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-4 text-brand-800 dark:text-brand-500">Contato</h1>
      <div className="max-w-xl mx-auto bg-white dark:bg-[#0b0b1a] p-6 rounded shadow">
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="text-sm">Nome</label>
          <input value={nome} onChange={(e) => setNome(e.target.value)} className="p-2 border rounded bg-gray-50 dark:bg-[#0b0b1a]" required />

          <label className="text-sm">E-mail</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="p-2 border rounded bg-gray-50 dark:bg-[#0b0b1a]" required />

          <label className="text-sm">Mensagem</label>
          <textarea value={mensagem} onChange={(e) => setMensagem(e.target.value)} rows={5} className="p-2 border rounded bg-gray-50 dark:bg-[#0b0b1a]" required />

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded bg-brand-500 text-black" disabled={loading}>{loading ? "Enviando..." : "Enviar"}</button>
            {ok && <span className="text-green-600">{ok}</span>}
            {err && <span className="text-red-600">{err}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}
