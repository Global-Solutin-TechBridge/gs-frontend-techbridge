
const membros = [
  { nome: "Ana Carolina Pereira Fontes", turma: "1TDSPV", rm: "562145", foto: "/assets/Carolina_ft.jpg", github: "#", linkedin: "#" },
  { nome: "Daniel Nicolas Leoterio", turma: "1TDSPV", rm: "562186", foto: "/assets/Daniel_ft.jpg", github: "", linkedin: "#" },
  { nome: "Matheus Moya de Oliveira", turma: "1TDSPV", rm: "562822", foto: "/assets/Matheus_ft.jpg", github: "#", linkedin: "#" }
];

export default function Integrantes() {
  return (
    <section className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8 text-brand-800 dark:text-brand-500 text-center">Integrantes</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {membros.map((m, i) => (
          <article key={i} className="bg-white dark:bg-[#0b0b1a] p-6 rounded-lg shadow text-center">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden ring-4 ring-brand-500 mb-4">
              <img src={m.foto} alt={m.nome} className="w-full h-full object-cover" />
            </div>
            <h2 className="font-semibold">{m.nome}</h2>
            <p>Turma: {m.turma}</p>
            <p>RM: {m.rm}</p>
            <div className="mt-3 flex justify-center gap-2">
              <a href={m.github} target="_blank" rel="noreferrer" className="text-sm underline">GitHub</a>
              <a href={m.linkedin} target="_blank" rel="noreferrer" className="text-sm underline">LinkedIn</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
