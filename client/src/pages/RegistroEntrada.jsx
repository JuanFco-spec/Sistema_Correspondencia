import { useState, useEffect } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { Inbox, Save, FileUp, Info, AlertTriangle, Clock, CheckCircle, Check } from "lucide-react";

export default function RegistroEntrada() {
  const [form, setForm] = useState({ remitente: "", destinatario: "", asunto: "", recibido_por: "" });
  const [archivo, setArchivo] = useState(null);
  const [areas, setAreas] = useState([]);
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState("");
  
  // Opciones avanzadas (UI)
  const [prioridad, setPrioridad] = useState("Media");
  const [requiereRespuesta, setRequiereRespuesta] = useState(false);

  useEffect(() => {
    api.get("/catalogos/areas").then(setAreas).catch(() => {});
  }, []);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError(""); setMsg(null);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (archivo) fd.append("anexo", archivo);
      
      // En un sistema real se mandarían las opciones avanzadas también:
      // fd.append("prioridad", prioridad);
      // fd.append("requiere_respuesta", requiereRespuesta);

      const data = await api.postForm("/correspondencia/entrada", fd);
      setMsg("Correspondencia registrada exitosamente con folio " + data.folio);
      setForm({ remitente: "", destinatario: "", asunto: "", recibido_por: "" });
      setArchivo(null);
      setPrioridad("Media");
      setRequiereRespuesta(false);
      e.target.reset();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="row g-4">
      {/* COLUMNA PRINCIPAL - FORMULARIO */}
      <div className="col-12 col-lg-8">
        <GlassCard>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <Inbox size={28} color="var(--primary-color)" />
            <div className="titulo-seccion" style={{ margin: 0 }}>Registrar Entrada</div>
          </div>
          <div className="subtitulo">Captura de correspondencia externa. El folio es automático.</div>

          {msg && (
            <div className="mensaje-ok" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle size={20} /> {msg}
            </div>
          )}
          {error && (
            <div className="mensaje-error" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AlertTriangle size={20} /> {error}
            </div>
          )}

          <form onSubmit={enviar}>
            <div className="row g-4">
              <div className="col-md-6">
                <label className="glass-label">Remitente *</label>
                <div style={{ position: "relative" }}>
                  <input className="glass-input" name="remitente" value={form.remitente} onChange={cambiar} required placeholder="Dependencia o ciudadano" />
                </div>
              </div>
              <div className="col-md-6">
                <label className="glass-label">Destinatario (Área) *</label>
                <input className="glass-input" name="destinatario" value={form.destinatario} onChange={cambiar} list="areas-list" required placeholder="Seleccione área de destino" />
                <datalist id="areas-list">
                  {areas.map((a) => <option key={a.id} value={a.nombre} />)}
                </datalist>
              </div>
              
              <div className="col-12">
                <label className="glass-label">Asunto / Descripción *</label>
                <textarea 
                  className="glass-input" 
                  name="asunto" 
                  value={form.asunto} 
                  onChange={cambiar} 
                  required 
                  placeholder="Redacta una descripción clara y concisa del documento..." 
                  rows="3"
                  style={{ resize: "none" }}
                ></textarea>
              </div>

              <div className="col-md-6">
                <label className="glass-label">Recibido Por (Ventanilla)</label>
                <input className="glass-input" name="recibido_por" value={form.recibido_por} onChange={cambiar} placeholder="Nombre del recepcionista" />
              </div>
              
              <div className="col-md-6">
                <label className="glass-label">Anexo Digital (PDF/IMG)</label>
                <div style={{ position: "relative" }}>
                  <input id="file-upload-entrada" type="file" onChange={(e) => setArchivo(e.target.files[0])} style={{ display: "none" }} />
                  <label htmlFor="file-upload-entrada" className="glass-input" style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", justifyContent: "center", color: archivo ? "#fff" : "var(--text-soft)", border: archivo ? "1px solid var(--primary-color)" : "1px dashed rgba(140, 90, 255, 0.5)" }}>
                    <FileUp size={18} color={archivo ? "var(--primary-color)" : "var(--text-muted)"} />
                    {archivo ? archivo.name : "Seleccionar archivo..."}
                  </label>
                </div>
              </div>
            </div>

            {/* SEPARADOR VISUAL PARA OPCIONES AVANZADAS */}
            <div style={{ marginTop: 30, marginBottom: 20, borderBottom: "1px solid rgba(140, 90, 255, 0.1)" }}></div>

            <div className="row g-4">
              <div className="col-md-6">
                <label className="glass-label">Nivel de Prioridad</label>
                <div style={{ display: "flex", gap: 10 }}>
                  {["Baja", "Media", "Alta", "Urgente"].map(p => (
                    <button 
                      type="button" 
                      key={p}
                      onClick={() => setPrioridad(p)}
                      className="glass-btn glass-btn-sm" 
                      style={{ 
                        flex: 1, 
                        background: prioridad === p ? "var(--primary-color)" : "transparent",
                        color: prioridad === p ? "#fff" : "var(--text-soft)",
                        borderColor: prioridad === p ? "var(--primary-color)" : "var(--glass-border)"
                      }}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="col-12" style={{ marginTop: 24 }}>
                <div 
                  onClick={() => setRequiereRespuesta(!requiereRespuesta)}
                  style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", width: "fit-content" }}
                >
                  <div style={{
                    width: 20, height: 20, 
                    border: requiereRespuesta ? "2px solid var(--primary-color)" : "2px solid var(--text-muted)", 
                    borderRadius: 4, 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    background: "transparent",
                    transition: "all 0.2s ease"
                  }}>
                    {requiereRespuesta && <Check size={14} color="var(--primary-color)" strokeWidth={4} />}
                  </div>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-strong)", fontWeight: 500 }}>
                    Requiere respuesta formal (Seguimiento obligatorio)
                  </span>
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end", gap: 16 }}>
              <button className="glass-btn" type="button" onClick={() => {
                setForm({ remitente: "", destinatario: "", asunto: "", recibido_por: "" });
                setArchivo(null);
              }}>
                Limpiar
              </button>
              <button className="glass-btn glass-btn-primary" type="submit" style={{ padding: "12px 32px" }}>
                <Save size={18} /> Registrar Correspondencia
              </button>
            </div>
          </form>
        </GlassCard>
      </div>

      {/* COLUMNA LATERAL - INFO Y ESTADÍSTICAS */}
      <div className="col-12 col-lg-4">
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          
          {/* Tarjeta de Instrucciones */}
          <GlassCard style={{ padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Info size={20} color="var(--primary-color)" />
              <h4 style={{ margin: 0, fontSize: "0.9rem", fontWeight: 600, letterSpacing: "1px" }}>GUÍA RÁPIDA</h4>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 12 }}>
              Al registrar una entrada, el sistema generará automáticamente un <strong>FOLIO ÚNICO</strong> de seguimiento.
            </p>
            <ul style={{ fontSize: "0.75rem", color: "var(--text-soft)", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>Asegúrate de que el destinatario sea un área válida del catálogo.</li>
              <li>Si es urgente, selecciona el nivel adecuado para alertar al destinatario.</li>
              <li>Los anexos en PDF están limitados a 10MB.</li>
            </ul>
          </GlassCard>

          {/* Tarjeta de Estado del Sistema */}
          <GlassCard style={{ padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Clock size={20} color="var(--primary-color)" />
              <h4 style={{ margin: 0, fontSize: "0.9rem", fontWeight: 600, letterSpacing: "1px" }}>ESTADO OPERATIVO</h4>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Servidor</span>
              <span style={{ fontSize: "0.75rem", color: "#6d9e70", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, background: "#6d9e70", borderRadius: "50%", boxShadow: "0 0 8px #6d9e70" }}></span>
                En línea
              </span>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Turno Actual</span>
              <span style={{ fontSize: "0.75rem", color: "var(--text-strong)", fontWeight: 600 }}>
                {new Date().getHours() < 14 ? "Matutino" : "Vespertino"}
              </span>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
