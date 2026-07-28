import { createContext, useContext, useState, useEffect } from "react";
import { obtenerUsuario, guardarSesion, cerrarSesion } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inicializar el usuario desde el localStorage
    const u = obtenerUsuario();
    if (u) {
      setUsuario(u);
    }
    setLoading(false);
  }, []);

  const login = (token, user) => {
    guardarSesion(token, user);
    setUsuario(user);
  };

  const logout = () => {
    cerrarSesion();
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe estar dentro del proveedor AuthProvider");
  }
  return context;
}
