import { Routes, Route, Navigate } from "react-router-dom";

/* public pages */
import Home from "../pages/public/Home";
import Sobre from "../pages/public/Sobre";
import Integrantes from "../pages/public/Integrantes";
import FAQ from "../pages/public/FAQ";
import Contato from "../pages/public/Contato";

/* auth pages */
import LoginEstagiario from "../pages/auth/LoginEstagiario";
import LoginEmpresa from "../pages/auth/LoginEmpresa";

/* estagiario pages */
import PerfilEstagiario from "../pages/estagiario/PerfilEstagiario";
import ProjetosEstagiario from "../pages/estagiario/ProjetosEstagiario";
import InscricoesEstagiario from "../pages/estagiario/InscricoesEstagiario";
import CursosEstagiario from "../pages/estagiario/CursosEstagiario";
import FeedbackEstagiario from "../pages/estagiario/FeedbackEstagiario";

/* empresa pages */
import PerfilEmpresa from "../pages/empresa/PerfilEmpresa";
import ProjetosEmpresa from "../pages/empresa/ProjetosEmpresa";
import InscricoesEmpresa from "../pages/empresa/InscricoesEmpresa";
import FeedbackEmpresa from "../pages/empresa/FeedbackEmpresa";

/* helpers */
import { useAuth } from "../context/authContext";

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* public */}
      <Route path="/" element={<Home />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/integrantes" element={<Integrantes />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/contato" element={<Contato />} />

      {/* auth */}
      <Route path="/login-estagiario" element={<LoginEstagiario />} />
      <Route path="/login-empresa" element={<LoginEmpresa />} />

      {/* protected estagiario */}
      <Route path="/estagiario/perfil" element={user?.type === "estagiario" ? <PerfilEstagiario /> : <Navigate to="/login-estagiario" />} />
      <Route path="/estagiario/projetos" element={user?.type === "estagiario" ? <ProjetosEstagiario /> : <Navigate to="/login-estagiario" />} />
      <Route path="/estagiario/inscricoes" element={user?.type === "estagiario" ? <InscricoesEstagiario /> : <Navigate to="/login-estagiario" />} />
      <Route path="/estagiario/cursos" element={user?.type === "estagiario" ? <CursosEstagiario /> : <Navigate to="/login-estagiario" />} />
      <Route path="/estagiario/feedbacks" element={user?.type === "estagiario" ? <FeedbackEstagiario /> : <Navigate to="/login-estagiario" />} />

      {/* protected empresa */}
      <Route path="/empresa/perfil" element={user?.type === "contratante" ? <PerfilEmpresa /> : <Navigate to="/login-empresa" />} />
      <Route path="/empresa/projetos" element={user?.type === "contratante" ? <ProjetosEmpresa /> : <Navigate to="/login-empresa" />} />
      <Route path="/empresa/inscricoes" element={user?.type === "contratante" ? <InscricoesEmpresa /> : <Navigate to="/login-empresa" />} />
      <Route path="/empresa/feedbacks" element={user?.type === "contratante" ? <FeedbackEmpresa /> : <Navigate to="/login-empresa" />} />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
