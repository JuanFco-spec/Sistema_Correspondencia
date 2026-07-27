import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api, guardarSesion } from "../services/api";
import GlassCard from "../components/GlassCard";
import { User, Lock, LogIn, Fingerprint, ShieldCheck, ChevronRight } from "lucide-react";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [focused, setFocused] = useState(null);
  
  // Animación suave de entrada
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const navigate = useNavigate();

  const entrar = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);
    try {
      const data = await api.post("/auth/login", { usuario, password });
      guardarSesion(data.token, data.usuario);
      // Efecto de transición
      setTimeout(() => navigate("/"), 400);
    } catch (err) {
      setError(err.message);
      setCargando(false);
    }
  };

  return (
    <div className="centro-pantalla" style={{ position: "relative", overflow: "hidden" }}>
      {/* Círculos decorativos de fondo para un efecto premium extra */}
      <div style={{ position: "absolute", top: "10%", left: "15%", width: "40vw", height: "40vw", background: "radial-gradient(circle, rgba(140, 90, 255, 0.15) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none", filter: "blur(40px)" }}></div>
      <div style={{ position: "absolute", bottom: "-10%", right: "10%", width: "35vw", height: "35vw", background: "radial-gradient(circle, rgba(109, 158, 112, 0.1) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none", filter: "blur(60px)" }}></div>

      <div style={{ 
        display: "flex", 
        width: "100%", 
        maxWidth: 960, 
        height: 540,
        margin: "0 20px",
        borderRadius: 24,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.05)",
        background: "rgba(15, 15, 25, 0.6)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        overflow: "hidden",
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)"
      }}>
        
        {/* PANEL IZQUIERDO - LOGIN FORM */}
        <div style={{ 
          flex: "1 1 50%", 
          padding: "50px", 
          display: "flex", 
          flexDirection: "column", 
          justifyContent: "center",
          position: "relative",
          zIndex: 10
        }}>
          <div style={{ marginBottom: 40 }}>
            <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: 0, background: "linear-gradient(135deg, #fff 0%, #a5a5b5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Bienvenido de nuevo
            </h1>
            <p style={{ color: "var(--text-soft)", fontSize: "0.95rem", marginTop: 8 }}>
              Ingresa tus credenciales para acceder a la plataforma.
            </p>
          </div>

          {error && (
            <div style={{ 
              background: "rgba(255, 92, 92, 0.1)", 
              borderLeft: "3px solid #ff5c5c", 
              padding: "12px 16px", 
              borderRadius: "0 8px 8px 0", 
              color: "#ff5c5c", 
              fontSize: "0.85rem", 
              marginBottom: 24,
              animation: "shake 0.4s ease-in-out" 
            }}>
              {error}
            </div>
          )}

          <form onSubmit={entrar} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8, fontWeight: 600 }}>
                Usuario
              </label>
              <div style={{ position: "relative" }}>
                <input
                  style={{
                    width: "100%",
                    background: "rgba(0,0,0,0.2)",
                    border: `1px solid ${focused === 'user' ? 'var(--primary-color)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: 12,
                    padding: "14px 16px 14px 44px",
                    color: "#fff",
                    fontSize: "0.95rem",
                    transition: "all 0.3s ease",
                    outline: "none",
                    boxShadow: focused === 'user' ? "0 0 0 4px rgba(140, 90, 255, 0.1)" : "none"
                  }}
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  onFocus={() => setFocused('user')}
                  onBlur={() => setFocused(null)}
                  placeholder="ej. jperez"
                  autoFocus
                />
                <User size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: focused === 'user' ? 'var(--primary-color)' : 'var(--text-muted)', transition: "color 0.3s ease" }} />
              </div>
            </div>
            
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
                  Contraseña
                </label>
                <span style={{ fontSize: "0.75rem", color: "var(--primary-color)", cursor: "pointer", fontWeight: 500 }}>
                  ¿Olvidaste tu clave?
                </span>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  type="password"
                  style={{
                    width: "100%",
                    background: "rgba(0,0,0,0.2)",
                    border: `1px solid ${focused === 'pass' ? 'var(--primary-color)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: 12,
                    padding: "14px 16px 14px 44px",
                    color: "#fff",
                    fontSize: "0.95rem",
                    transition: "all 0.3s ease",
                    outline: "none",
                    boxShadow: focused === 'pass' ? "0 0 0 4px rgba(140, 90, 255, 0.1)" : "none",
                    letterSpacing: "2px"
                  }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocused('pass')}
                  onBlur={() => setFocused(null)}
                  placeholder="••••••••"
                />
                <Lock size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: focused === 'pass' ? 'var(--primary-color)' : 'var(--text-muted)', transition: "color 0.3s ease" }} />
              </div>
            </div>

            <button
              style={{
                marginTop: 10,
                width: "100%",
                background: "rgba(140, 90, 255, 0.1)",
                border: "1px solid var(--primary-color)",
                borderRadius: 12,
                padding: "16px",
                color: "#fff",
                fontSize: "1rem",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                cursor: cargando ? "wait" : "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 8px 20px -6px rgba(140, 90, 255, 0.5)",
                transform: cargando ? "scale(0.98)" : "scale(1)",
                opacity: cargando ? 0.8 : 1
              }}
              disabled={cargando}
            >
              {cargando ? (
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div className="spinner-border spinner-border-sm text-light" role="status"></div>
                  Verificando...
                </div>
              ) : (
                <>Acceder al Sistema <ChevronRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        {/* PANEL DERECHO - ARTE Y BRANDING */}
        <div style={{ 
          flex: "1 1 50%", 
          background: "linear-gradient(140deg, rgba(20,20,30,0.8) 0%, rgba(10,10,15,0.9) 100%)",
          borderLeft: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Elementos decorativos abstractos */}
          <div style={{ position: "absolute", width: "150%", height: "100%", background: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10,50 Q30,10 50,50 T90,50\" fill=\"none\" stroke=\"rgba(140,90,255,0.1)\" stroke-width=\"0.5\"/><path d=\"M10,60 Q30,20 50,60 T90,60\" fill=\"none\" stroke=\"rgba(109,158,112,0.1)\" stroke-width=\"0.5\"/></svg>')", backgroundSize: "cover", opacity: 0.5, animation: "float 20s infinite linear" }}></div>
          
          <svg 
            viewBox="0 0 100 100" 
            width="140" 
            height="140" 
            style={{ 
              filter: "drop-shadow(0 15px 25px rgba(140, 90, 255, 0.5))",
              marginBottom: 30,
              zIndex: 2,
              animation: "float 6s ease-in-out infinite"
            }}
          >
            <defs>
              <linearGradient id="planeGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="var(--primary-color)" />
              </linearGradient>
              <linearGradient id="planeGrad2" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#6d4aff" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
              </linearGradient>
            </defs>
            {/* Ala Izquierda */}
            <path d="M10,40 L45,55 L85,20 Z" fill="url(#planeGrad1)" opacity="0.85" />
            {/* Ala Derecha */}
            <path d="M45,55 L70,90 L85,20 Z" fill="url(#planeGrad2)" opacity="0.95" />
            {/* Pliegue Inferior */}
            <path d="M45,55 L45,80 L55,65 Z" fill="#4b30a5" opacity="0.6" />
          </svg>
          
          <div style={{ textAlign: "center", zIndex: 2 }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 800, margin: 0, letterSpacing: "1px", background: "linear-gradient(135deg, #fff 0%, #a5a5b5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "slideInUp 0.8s ease-out 0.2s both" }}>SoAirBy!</h2>
            <div style={{ width: 40, height: 3, background: "var(--primary-color)", margin: "16px auto", borderRadius: 2, animation: "slideInUp 0.8s ease-out 0.4s both" }}></div>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: 300, margin: "0 auto", animation: "slideInUp 0.8s ease-out 0.6s both" }}>
              Sistema Inteligente de Administración de Correspondencia Gubernamental.
            </p>
          </div>
          
          <div style={{ display: "flex", gap: 20, marginTop: 50, zIndex: 2, animation: "slideInUp 0.8s ease-out 0.8s both" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
                <ShieldCheck size={20} color="var(--primary-hover)" />
              </div>
              <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px" }}>Seguro</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
                <Fingerprint size={20} color="#6d9e70" />
              </div>
              <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px" }}>Auditable</span>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 768px) {
          .centro-pantalla > div {
            flex-direction: column !important;
            height: auto !important;
          }
          .centro-pantalla > div > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
