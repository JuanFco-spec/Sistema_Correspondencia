import { useState, useEffect } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { FileText, CheckCircle, AlertTriangle, FilePlus, PenTool, Printer, ListTodo } from "lucide-react";

export default function Fichas() {
  const [correspondencia, setCorrespondencia] = useState([]);
  const [fichas, setFichas] = useState([]);
  const [corrId, setCorrId] = useState("");
  const [acuse, setAcuse] = useState({});
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const cargar = async () => {
    try {
      const [corr, fic] = await Promise.all([
        api.get("/correspondencia?tipo=entrada"),
        api.get("/fichas"),
      ]);
      setCorrespondencia(corr);
      setFichas(fic);
    } catch (err) { setError(err.message); }
  };

  useEffect(() => { cargar(); }, []);

  const crearFicha = async (e) => {
    e.preventDefault();
    setError(""); setMsg("");
    try {
      const data = await api.post("/fichas", { correspondencia_id: Number(corrId) });
      setMsg("Ficha de gestión creada exitosamente. Folio: " + data.folio);
      setCorrId("");
      cargar();
    } catch (err) { setError(err.message); }
  };

  const firmar = async (fichaId) => {
    setError(""); setMsg("");
    const nombre = acuse[fichaId];
    if (!nombre) { setError("Debes escribir el nombre de quien recibe para registrar el acuse."); return; }
    try {
      const fd = new FormData();
      fd.append("acuse_nombre", nombre);
      await api.putForm("/fichas/" + fichaId + "/acuse", fd);
      setMsg("Acuse digital registrado correctamente.");
      setAcuse({ ...acuse, [fichaId]: "" });
      cargar();
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="row g-4">
      {/* COLUMNA IZQUIERDA - GENERAR FICHA */}
      <div className="col-12 col-lg-4">
        <GlassCard style={{ height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <FilePlus size={28} color="var(--primary-color)" />
            <div className="titulo-seccion" style={{ margin: 0, fontSize: "1.4rem" }}>Generar Ficha</div>
          </div>
          <div className="subtitulo">Asigna una ficha de gestión a un registro de entrada.</div>

          {msg && (
            <div className="mensaje-ok" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: "12px 16px" }}>
              <CheckCircle size={18} /> {msg}
            </div>
          )}
          {error && (
            <div className="mensaje-error" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: "12px 16px" }}>
              <AlertTriangle size={18} /> {error}
            </div>
          )}

          <form onSubmit={crearFicha} style={{ marginTop: 24 }}>
            <label className="glass-label">Correspondencia de Entrada *</label>
            <div style={{ position: "relative", marginBottom: 20 }}>
              <select className="glass-input glass-select" value={corrId} onChange={(e) => setCorrId(e.target.value)} required style={{ paddingLeft: 38 }}>
                <option value="">Selecciona un folio de entrada…</option>
                {correspondencia.map((c) => (
                  <option key={c.id} value={c.id}>{c.folio} — {c.asunto}</option>
                ))}
              </select>
              <FileText size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
            </div>

            <button className="glass-btn glass-btn-primary" style={{ width: "100%", padding: "12px 0" }}>
              <FilePlus size={18} /> Crear Ficha de Gestión
            </button>
          </form>

          <div style={{ marginTop: 40, padding: "16px", borderRadius: "2px", border: "1px dashed rgba(140, 90, 255, 0.3)", background: "rgba(140, 90, 255, 0.05)" }}>
            <h5 style={{ fontSize: "0.8rem", color: "var(--primary-hover)", margin: "0 0 8px 0", display: "flex", alignItems: "center", gap: 8 }}>
              <ListTodo size={14} /> INFORMACIÓN
            </h5>
            <p style={{ fontSize: "0.75rem", color: "var(--text-soft)", margin: 0, lineHeight: 1.5 }}>
              La ficha de gestión funciona como un acuse electrónico. Permite llevar un control exacto de quién y cuándo recibió un documento para su trámite.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* COLUMNA DERECHA - TABLA DE FICHAS */}
      <div className="col-12 col-lg-8">
        <GlassCard style={{ height: "100%", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FileText size={20} color="var(--primary-color)" />
              <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, letterSpacing: "1px" }}>GESTIÓN DE FICHAS Y ACUSES</h3>
            </div>
            <button className="glass-btn glass-btn-sm" title="Imprimir listado (Próximamente)">
              <Printer size={14} /> Imprimir
            </button>
          </div>

          <div className="glass-table-container" style={{ flex: 1 }}>
            <table className="glass-table">
              <thead>
                <tr>
                  <th>Folio</th>
                  <th>Asunto</th>
                  <th>Estado del Acuse</th>
                  <th style={{ width: 280 }}>Acción (Firma Digital)</th>
                </tr>
              </thead>
              <tbody>
                {fichas.map((f) => (
                  <tr key={f.id}>
                    <td style={{ fontWeight: 700, color: "var(--primary-hover)" }}>{f.folio}</td>
                    <td style={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.asunto}</td>
                    <td>
                      {f.acusado ? (
                        <span style={{ 
                          fontSize: "0.65rem", padding: "4px 8px", borderRadius: "4px", 
                          background: "rgba(109, 158, 112, 0.15)", color: "#6d9e70", fontWeight: 600, textTransform: "uppercase"
                        }}>
                          <CheckCircle size={12} style={{ marginRight: 4 }} /> Entregado a: {f.acuse_nombre}
                        </span>
                      ) : (
                        <span style={{ 
                          fontSize: "0.65rem", padding: "4px 8px", borderRadius: "4px", 
                          background: "rgba(212, 163, 115, 0.15)", color: "#d4a373", fontWeight: 600, textTransform: "uppercase"
                        }}>
                          <AlertTriangle size={12} style={{ marginRight: 4 }} /> Pendiente
                        </span>
                      )}
                    </td>
                    <td>
                      {!f.acusado ? (
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <div style={{ position: "relative", flex: 1 }}>
                            <input 
                              className="glass-input" 
                              style={{ padding: "8px 10px 8px 30px", marginBottom: 0, fontSize: "0.75rem", background: "rgba(0,0,0,0.3)" }} 
                              placeholder="Nombre de quien recibe"
                              value={acuse[f.id] || ""} 
                              onChange={(e) => setAcuse({ ...acuse, [f.id]: e.target.value })} 
                            />
                            <PenTool size={12} style={{ position: "absolute", left: 10, top: 10, color: "var(--text-muted)" }} />
                          </div>
                          <button className="glass-btn glass-btn-primary" style={{ padding: "8px 16px", fontSize: "0.7rem", height: "35px" }} onClick={() => firmar(f.id)}>
                            Firmar
                          </button>
                        </div>
                      ) : (
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Acuse completado</span>
                      )}
                    </td>
                  </tr>
                ))}
                {fichas.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center", padding: "40px 20px" }}>
                      <FileText size={40} color="rgba(255,255,255,0.1)" style={{ marginBottom: 12 }} />
                      <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Aún no hay fichas de gestión generadas.</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
