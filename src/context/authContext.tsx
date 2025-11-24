import React, { createContext, useContext, useEffect, useState } from "react";

interface User {
  id: number;
  type: "estagiario" | "contratante";
  email: string;
}

interface AuthContextData {
  user: User | null;
  loginEstagiario: (email: string, senha: string) => Promise<void>;
  loginEmpresa: (email: string, senha: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("tb_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("tb_user", JSON.stringify(user));
    else localStorage.removeItem("tb_user");
  }, [user]);

  // --- LOGIN ESTAGIÁRIO REAL ---
  const loginEstagiario = async (email: string, senha: string) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/estagiarios/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    if (!res.ok) throw new Error("Estagiário não encontrado");

    const data = await res.json();
    setUser({ ...data, type: "estagiario" });
  };

  // --- LOGIN EMPRESA REAL ---
  const loginEmpresa = async (email: string, senha: string) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/empresas/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    if (!res.ok) throw new Error("Empresa não encontrada");

    const data = await res.json();
    setUser({ ...data, type: "contratante" });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, loginEstagiario, loginEmpresa, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
