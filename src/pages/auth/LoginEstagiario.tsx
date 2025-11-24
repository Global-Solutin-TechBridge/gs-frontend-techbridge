import React, { useState } from "react";
import { useAuth } from "../../context/authContext";
import { useNavigate } from "react-router-dom";

export default function LoginEstagiario() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const { loginEstagiario } = useAuth();
  const nav = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginEstagiario(email, senha);
      nav("/estagiario/perfil");
    } catch {
      alert("Credenciais inválidas");
    }
  };

  return (
    <section className="container mx-auto py-12">
      <div className="max-w-md mx-auto bg-white dark:bg-[#0b0b1a] p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Login Estagiário</h2>
        <form onSubmit={submit} className="flex flex-col gap-3">

          <label>Email</label>
          <input
            type="email"
            className="p-2 border rounded bg-gray-50 dark:bg-[#0b0b1a]"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label>Senha</label>
          <input
            type="password"
            className="p-2 border rounded bg-gray-50 dark:bg-[#0b0b1a]"
            value={senha}
            onChange={e => setSenha(e.target.value)}
          />

          <button className="px-4 py-2 rounded bg-brand-500 text-black">Entrar</button>
        </form>
      </div>
    </section>
  );
}
