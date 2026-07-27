import { useState, useEffect } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { Search, Filter, Hash, Tag, Activity, Type, Eye, Download, Printer } from "lucide-react";

export default function Buscar() {
  const [filtros, setFiltros] = useState({ folio: "", tipo: "", estado: "", texto: "" });
  const [resultados, setResultados] = useState([]);
  const [error, setError] = useState("");

  const cambiar = (e) => setFiltros({ ...filtros, [e.target.name]: e.target.value });

  const buscar = async (e) => {
    if (e) e.preventDefault();
    setError("");
    try {
      const params = new URLSearchParams();
      Object.entries(filtros).forEach(([k, v]) => v && params.append(k, v));
      const data = await api.get("/correspondencia?" + params.toString());
      setResultados(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { buscar(); }, []);

  const fecha = (f) => new Date(f).toLocaleString("es-MX", { dateStyle: "short", timeStyle: "short" });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* SECCIÓN DE FILTROS */}
      <GlassCard style={{ padding: "24px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Search size={28} color="var(--primary-color)" />
            <div>
              <div className="titulo-seccion" style={{ margin: 0, fontSize: "1.6rem" }}>Búsqueda Avanzada</div>
              <div className="subtitulo" style={{ margin: 0, marginTop: 4 }}>Filtra y localiza correspondencia registrada</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="glass-btn" style={{ padding: "8px 16px" }} title="Exportar a Excel (Próximamente)">
              <Download size={16} /> Excel
            </button>
            <button className="glass-btn" style={{ padding: "8px 16px" }} title="Imprimir Reporte (Próximamente)">
              <Printer size={16} /> Imprimir
            </button>
          </div>
        </div>

        {error && <div className="mensaje-error">{error}</div>}

        <form onSubmit={buscar}>
          <div className="row g-3 align-items-end">
            <div className="col-12 col-md-3">
              <label className="glass-label" style={{ whiteSpace: "nowrap" }}>Folio exacto</label>
              <div style={{ position: "relative" }}>
                <input className="glass-input" name="folio" value={filtros.folio} onChange={cambiar} placeholder="Ej. E-2026-0001" style={{ paddingLeft: 36, marginBottom: 0 }} />
                <Hash size={16} style={{ position: "absolute", left: 12, top: 11, color: "var(--text-muted)" }} />
              </div>
            </div>
            
            <div className="col-12 col-md-2">
              <label className="glass-label" style={{ whiteSpace: "nowrap" }}>Tipo</label>
              <div style={{ position: "relative" }}>
                <select className="glass-input glass-select" name="tipo" value={filtros.tipo} onChange={cambiar} style={{ paddingLeft: 36, marginBottom: 0 }}>
                  <option value="">Todos</option>
                  <option value="entrada">Entrada</option>
                  <option value="salida">Salida</option>
                </select>
                <Tag size={16} style={{ position: "absolute", left: 12, top: 11, color: "var(--text-muted)" }} />
              </div>
            </div>
            
            <div className="col-12 col-md-3">
              <label className="glass-label" style={{ whiteSpace: "nowrap" }}>Estado actual</label>
              <div style={{ position: "relative" }}>
                <select className="glass-input glass-select" name="estado" value={filtros.estado} onChange={cambiar} style={{ paddingLeft: 36, marginBottom: 0 }}>
                  <option value="">Todos</option>
                  <option value="registrada">Registrada</option>
                  <option value="entregada">Entregada</option>
                  <option value="confidencial_sin_abrir">Confidencial (Sin abrir)</option>
                  <option value="devuelta">Devuelta / Rechazada</option>
                </select>
                <Activity size={16} style={{ position: "absolute", left: 12, top: 11, color: "var(--text-muted)" }} />
              </div>
            </div>
            
            <div className="col-12 col-md-4">
              <label className="glass-label" style={{ whiteSpace: "nowrap" }}>Texto (Asunto / Remitente)</label>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ position: "relative", flex: 1 }}>
                  <input className="glass-input" name="texto" value={filtros.texto} onChange={cambiar} placeholder="Palabras clave..." style={{ paddingLeft: 36, marginBottom: 0 }} />
                  <Type size={16} style={{ position: "absolute", left: 12, top: 11, color: "var(--text-muted)" }} />
                </div>
                <button className="glass-btn glass-btn-primary" type="submit" style={{ padding: "0 20px" }}>
                  <Filter size={18} />
                </button>
              </div>
            </div>
          </div>
        </form>
      </GlassCard>

      {/* SECCIÓN DE RESULTADOS */}
      <GlassCard style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(140, 90, 255, 0.1)", background: "rgba(0,0,0,0.2)" }}>
          <span style={{ fontSize: "0.85rem", color: "var(--text-soft)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>
            Resultados Encontrados ({resultados.length})
          </span>
        </div>
        
        <div className="glass-table-container">
          <table className="glass-table" style={{ border: "none", minWidth: 1000 }}>
            <thead>
              <tr>
                <th style={{ paddingLeft: 24, whiteSpace: "nowrap" }}>Folio</th>
                <th>Tipo</th>
                <th>Remitente</th>
                <th>Destinatario</th>
                <th>Asunto</th>
                <th>Estado</th>
                <th style={{ whiteSpace: "nowrap" }}>Fecha</th>
                <th style={{ textAlign: "center", paddingRight: 24 }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {resultados.map((c) => (
                <tr key={c.id}>
                  <td style={{ paddingLeft: 24, fontWeight: 700, color: "var(--primary-hover)", whiteSpace: "nowrap" }}>{c.folio}</td>
                  <td>
                    <span style={{ 
                      fontSize: "0.65rem", 
                      padding: "4px 8px", 
                      borderRadius: "4px", 
                      background: c.tipo === "entrada" ? "rgba(140, 90, 255, 0.15)" : "rgba(109, 158, 112, 0.15)",
                      color: c.tipo === "entrada" ? "var(--primary-color)" : "#6d9e70",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      whiteSpace: "nowrap"
                    }}>
                      {c.tipo}
                    </span>
                  </td>
                  <td>{c.remitente || "—"}</td>
                  <td>{c.destinatario || "—"}</td>
                  <td style={{ maxWidth: 220, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.asunto}</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <span className={"badge-estado badge-" + c.estado.toLowerCase().replace(/ /g, "_")}>
                      {c.estado}
                    </span>
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>{fecha(c.fecha_hora)}</td>
                  <td style={{ textAlign: "center", paddingRight: 24 }}>
                    <button className="glass-btn" style={{ padding: "6px 12px", minWidth: 0, gap: 0 }} title="Ver Detalles">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {resultados.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", padding: "60px 20px" }}>
                    <Search size={48} color="rgba(255,255,255,0.1)" style={{ marginBottom: 16 }} />
                    <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No se encontraron registros que coincidan con los filtros.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
