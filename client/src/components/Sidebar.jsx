import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { obtenerUsuario } from "../services/api";
import { 
  LogOut, 
  User, 
  LayoutDashboard, 
  Inbox, 
  Send, 
  Lock, 
  XCircle, 
  Search, 
  FileText, 
  Database, 
  Users 
} from "lucide-react";

export default function Sidebar() {
  const usuario = obtenerUsuario();
  const navigate = useNavigate();
  const location = useLocation();

  const salir = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  if (!usuario) return null;

  const roles = usuario.rol;
  const hasRole = (rolesAllowed) => rolesAllowed.includes(roles);

  const MENU = [
    { to: "/", texto: "Inicio", icono: <LayoutDashboard size={20} />, roles: ["administrador", "encargado", "personal_uc", "personal_uaaa"] },
    
    // REGISTROS
    { to: "/entrada", texto: "Reg. Entrada", icono: <Inbox size={20} />, roles: ["administrador", "encargado", "personal_uc"] },
    { to: "/salida", texto: "Reg. Salida", icono: <Send size={20} />, roles: ["administrador", "encargado", "personal_uc"] },
    { to: "/confidencial", texto: "Confidencial", icono: <Lock size={20} />, roles: ["administrador", "encargado", "personal_uc"] },
    { to: "/rechazos", texto: "Rechazos", icono: <XCircle size={20} />, roles: ["administrador", "encargado", "personal_uc"] },
    
    // GESTIÓN
    { to: "/buscar", texto: "Buscar", icono: <Search size={20} />, roles: ["administrador", "encargado", "personal_uc", "personal_uaaa"] },
    { to: "/fichas", texto: "Fichas / Acuses", icono: <FileText size={20} />, roles: ["administrador", "encargado", "personal_uc"] },
    
    // ADMINISTRACIÓN
    { to: "/catalogos", texto: "Catálogos", icono: <Database size={20} />, roles: ["administrador"] },
    { to: "/usuarios", texto: "Usuarios", icono: <Users size={20} />, roles: ["administrador"] },
  ];

  return (
    <aside className="glass-sidebar">
      {/* BRANDING */}
      <div className="glass-sidebar-brand">
        <svg 
          viewBox="0 0 100 100" 
          className="glass-sidebar-logo"
          style={{ filter: "drop-shadow(0 4px 10px rgba(140, 90, 255, 0.5))" }}
        >
          <defs>
            <linearGradient id="planeGrad1_sidebar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="var(--primary-color)" />
            </linearGradient>
            <linearGradient id="planeGrad2_sidebar" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#6d4aff" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
            </linearGradient>
          </defs>
          <path d="M10,40 L45,55 L85,20 Z" fill="url(#planeGrad1_sidebar)" opacity="0.85" />
          <path d="M45,55 L70,90 L85,20 Z" fill="url(#planeGrad2_sidebar)" opacity="0.95" />
          <path d="M45,55 L45,80 L55,65 Z" fill="#4b30a5" opacity="0.6" />
        </svg>
        <span className="glass-sidebar-text brand-text">SoAirBy!</span>
      </div>

      {/* MENU ITEMS */}
      <div className="glass-sidebar-nav">
        {MENU.filter(m => m.roles.includes(usuario.rol)).map((m) => (
          <NavLink key={m.to} to={m.to} end={m.to === "/"} className={({ isActive }) => `glass-sidebar-link ${isActive ? "active" : ""}`}>
            <div className="sidebar-icon">{m.icono}</div>
            <span className="glass-sidebar-text">{m.texto}</span>
          </NavLink>
        ))}
      </div>

      {/* USER PROFILE & LOGOUT */}
      <div className="glass-sidebar-footer">
        <div className="glass-sidebar-user">
          <div className="sidebar-icon" style={{ color: "var(--primary-color)" }}>
            <User size={20} />
          </div>
          <div className="glass-sidebar-text user-info">
            <span className="user-name">{usuario.nombre}</span>
            <span className="user-role">{usuario.rol}</span>
          </div>
        </div>
        <button className="glass-sidebar-logout" onClick={salir} title="Cerrar sesión">
          <LogOut size={20} />
          <span className="glass-sidebar-text">Salir</span>
        </button>
      </div>
    </aside>
  );
}
