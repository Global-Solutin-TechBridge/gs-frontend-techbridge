import { type JSX } from "react";

export default function Sobre(): JSX.Element {
  return (
    <section className="container mx-auto py-12">
      <h1 className="text-3xl font-bold text-brand-800 dark:text-brand-500 mb-4">Sobre o Tech Bridge</h1>
      <p className="max-w-3xl">
        Tech Bridge é uma plataforma que conecta empresas, professores e pessoas com interesse em
        tecnologia a estagiários, jovens aprendizes e interessados. Nosso objetivo é profissionalizar,
        democratizar o acesso ao conhecimento e criar oportunidades reais de aprendizado em projetos
        colaborativos.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="bg-white dark:bg-[#0b0b1a] p-6 rounded shadow">
          <h2 className="font-semibold mb-2">Missão</h2>
          <p>Proporcionar oportunidades práticas para pessoas iniciarem e se desenvolverem na área de TI.</p>
        </div>
        <div className="bg-white dark:bg-[#0b0b1a] p-6 rounded shadow">
          <h2 className="font-semibold mb-2">Visão</h2>
          <p>Ser a ponte entre talentos em formação e organizações que precisam de inovação e colaboração.</p>
        </div>
      </div>
    </section>
  );
}
