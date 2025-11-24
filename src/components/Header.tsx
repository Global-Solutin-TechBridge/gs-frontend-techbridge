import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <header className="bg-brand-800 dark:bg-brand-700 text-black">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/logo-placeholder.svg" alt="Tech Bridge" className="w-10 h-10" />
          <span className="text-xl font-bold">Tech Bridge</span>
        </Link>

        <nav className="hidden md:flex gap-4 items-center">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/sobre" className="hover:underline">Sobre</Link>
          <Link to="/integrantes" className="hover:underline">Integrantes</Link>
          <Link to="/faq" className="hover:underline">FAQ</Link>
          <Link to="/contato" className="hover:underline">Contato</Link>
          <ThemeToggle />
          {!user && (
            <>
              <Link to="/login-estagiario" className="px-3 py-1 border rounded">Login Estagiário</Link>
              <Link to="/login-empresa" className="px-3 py-1 border rounded">Login Empresa</Link>
            </>
          )}
          {user && (
            <>
              <button onClick={() => { logout(); nav("/"); }} className="px-3 py-1 border rounded">Logout</button>
            </>
          )}
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button className="p-2" aria-label="menu">☰</button>
        </div>
      </div>
    </header>
  );
}
