import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="container mx-auto py-12 text-center">
      <h1 className="text-4xl font-bold text-brand-800 dark:text-brand-500 mb-4">Tech Bridge</h1>
      <p className="max-w-2xl mx-auto">Plataforma para conectar empresas com estagiários e jovens aprendizes.</p>
      <div className="mt-6 flex justify-center gap-4">
        <Link to="/login-estagiario" className="px-4 py-2 rounded bg-brand-500 text-black">Sou Estagiário</Link>
        <Link to="/login-empresa" className="px-4 py-2 rounded bg-brand-700 text-black">Sou Empresa</Link>
      </div>
    </section>
  );
}
