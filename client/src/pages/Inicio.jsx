import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, obtenerUsuario } from "../services/api";
import GlassCard from "../components/GlassCard";
import { 
  Inbox, 
  Send, 
  Lock, 
  Search, 
  FileText, 
  LayoutDashboard,
  Activity
} from "lucide-react";

export default function Inicio() {
  const usuario = obtenerUsuario();
  const [conteo, setConteo] = useState({ entrada: 0, salida: 0, confidencial: 0 });
  const [recientes, setRecientes] = useState([]);

  useEffect(() => {
    api.get("/correspondencia").then((data) => {
      setConteo({
        entrada: data.filter((c) => c.tipo === "entrada" && !c.confidencial).length,
        salida: data.filter((c) => c.tipo === "salida").length,
        confidencial: data.filter((c) => c.confidencial).length,
      });
      // Tomar los 5 más recientes
      setRecientes(data.slice(0, 5));
    }).catch(() => {});
  }, []);

  const accesos = [
    { to: "/entrada", icono: <Inbox size={22} />, texto: "Registrar Entrada", desc: "Captura de documentos externos" },
    { to: "/salida", icono: <Send size={22} />, texto: "Registrar Salida", desc: "Despacho de oficios internos" },
    { to: "/buscar", icono: <Search size={22} />, texto: "Búsqueda Avanzada", desc: "Localiza correspondencia por folio" },
    { to: "/fichas", icono: <FileText size={22} />, texto: "Fichas y Acuses", desc: "Gestión de firmas y entregas" },
  ];

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <LayoutDashboard size={28} color="var(--primary-color)" />
        <div>
          <div className="titulo-seccion" style={{ margin: 0 }}>Panel de Control</div>
          <div className="subtitulo" style={{ margin: 0 }}>Bienvenido de nuevo, {usuario?.nombre}</div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <GlassCard style={{ padding: "18px", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ padding: "12px", borderRadius: "50%", background: "rgba(140, 90, 255, 0.15)", color: "var(--primary-color)" }}>
              <Inbox size={26} />
            </div>
            <div>
              <div style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1 }}>{conteo.entrada}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-soft)", textTransform: "uppercase", letterSpacing: "1px", marginTop: 6 }}>Entradas Totales</div>
            </div>
          </GlassCard>
        </div>
        <div className="col-12 col-md-4">
          <GlassCard style={{ padding: "18px", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ padding: "12px", borderRadius: "50%", background: "rgba(109, 158, 112, 0.15)", color: "#6d9e70" }}>
              <Send size={26} />
            </div>
            <div>
              <div style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1 }}>{conteo.salida}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-soft)", textTransform: "uppercase", letterSpacing: "1px", marginTop: 6 }}>Salidas Totales</div>
            </div>
          </GlassCard>
        </div>
        <div className="col-12 col-md-4">
          <GlassCard style={{ padding: "18px", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ padding: "12px", borderRadius: "50%", background: "rgba(212, 163, 115, 0.15)", color: "#d4a373" }}>
              <Lock size={26} />
            </div>
            <div>
              <div style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1 }}>{conteo.confidencial}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-soft)", textTransform: "uppercase", letterSpacing: "1px", marginTop: 6 }}>Confidenciales</div>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <GlassCard style={{ height: '100%' }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Activity size={20} color="var(--primary-color)" />
              <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, letterSpacing: "1px" }}>ACTIVIDAD RECIENTE</h3>
            </div>
            {recientes.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                No hay correspondencia registrada recientemente.
              </div>
            ) : (
              <div className="glass-table-container">
                <table className="glass-table">
                  <thead>
                    <tr>
                      <th>Folio</th>
                      <th>Tipo</th>
                      <th>Asunto</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recientes.map((c) => (
                      <tr key={c.id}>
                        <td style={{ fontWeight: 600 }}>{c.folio}</td>
                        <td>{c.tipo.toUpperCase()}</td>
                        <td style={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.asunto}</td>
                        <td><span className={`badge-estado badge-${c.estado.toLowerCase().replace(/ /g, "_")}`}>{c.estado}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </GlassCard>
        </div>

        <div className="col-12 col-lg-5">
          <GlassCard style={{ height: '100%' }}>
            <h3 style={{ margin: "0 0 16px 0", fontSize: "1rem", fontWeight: 600, letterSpacing: "1px" }}>ACCESOS RÁPIDOS</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {accesos.map((a) => (
                <Link to={a.to} key={a.to} style={{ textDecoration: "none" }}>
                  <div className="glass-btn" style={{ 
                    width: "100%", 
                    justifyContent: "flex-start", 
                    padding: "12px 16px",
                    gap: 14
                  }}>
                    <div style={{ color: "var(--primary-color)", display: "flex", alignItems: "center" }}>{a.icono}</div>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontWeight: 600, color: "var(--text-strong)", fontSize: "0.8rem" }}>{a.texto}</div>
                      <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 2 }}>{a.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
