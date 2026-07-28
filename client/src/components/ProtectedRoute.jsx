import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Protege rutas: si no hay sesion manda al login.
// Si se pasan roles, solo esos roles entran (HU-16).
export default function ProtectedRoute({ children, roles }) {
  const { usuario, loading } = useAuth();
  
  if (loading) return <div>Cargando...</div>;
  if (!usuario) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(usuario.rol)) return <Navigate to="/" replace />;
  return children;
}
