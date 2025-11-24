export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-[#070717] text-gray-700 dark:text-gray-300">
      <div className="container mx-auto p-6 text-center">
        <p>© {new Date().getFullYear()} Tech Bridge — Desenvolvido pela equipe NeuroAI</p>
      </div>
    </footer>
  );
}
