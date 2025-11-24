import { type JSX } from "react";

const faqs = [
  { q: "Como me inscrevo em um projeto?", a: "Faça login como estagiário, navegue até 'Projetos' e clique em 'Inscrever' no card do projeto." },
  { q: "Como as empresas publicam projetos?", a: "Faça login como empresa e vá em 'Projetos' > 'Criar projeto'." },
  { q: "Os cursos são pagos?", a: "Isso depende do ofertante. Alguns cursos são gratuitos, outros podem ter custo." },
];

export default function FAQ(): JSX.Element {
  return (
    <section className="container mx-auto py-12">
      <h1 className="text-3xl font-bold text-brand-800 dark:text-brand-500 mb-6">Perguntas Frequentes</h1>
      <div className="grid gap-4">
        {faqs.map((f, i) => (
          <details key={i} className="bg-white dark:bg-[#0b0b1a] p-4 rounded shadow">
            <summary className="font-medium cursor-pointer">{f.q}</summary>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
