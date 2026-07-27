import { useState, useEffect } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { Send, Save, FileUp, Info, AlertTriangle, Clock, CheckCircle, Check } from "lucide-react";

export default function RegistroSalida() {
  const [form, setForm] = useState({ remitente: "", destinatario: "", asunto: "", num_oficio: "" });
  const [archivo, setArchivo] = useState(null);
  const [areas, setAreas] = useState([]);
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState("");

  const [prioridad, setPrioridad] = useState("Media");
  const [requiereFirma, setRequiereFirma] = useState(false);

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
      const data = await api.postForm("/correspondencia/salida", fd);
      setMsg("Correspondencia de salida registrada con folio " + data.folio);
      setForm({ remitente: "", destinatario: "", asunto: "", num_oficio: "" });
      setArchivo(null);
      setPrioridad("Media");
      setRequiereFirma(false);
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
            <Send size={28} color="#6d9e70" />
            <div className="titulo-seccion" style={{ margin: 0 }}>Registrar Salida</div>
          </div>
          <div className="subtitulo">Despacho de oficios internos generados por el área.</div>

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
                <label className="glass-label">Remitente (Tu Área) *</label>
                <input className="glass-input" name="remitente" value={form.remitente} onChange={cambiar} list="areas-list" required placeholder="Área que emite" />
                <datalist id="areas-list">
                  {areas.map((a) => <option key={a.id} value={a.nombre} />)}
                </datalist>
              </div>
              <div className="col-md-6">
                <label className="glass-label">Destinatario *</label>
                <input className="glass-input" name="destinatario" value={form.destinatario} onChange={cambiar} required placeholder="Nombre o área destino" />
              </div>
              
              <div className="col-md-6">
                <label className="glass-label">Número de Oficio *</label>
                <input className="glass-input" name="num_oficio" value={form.num_oficio} onChange={cambiar} required placeholder="Ej. OF-2023-001" />
              </div>

              <div className="col-md-6">
                <label className="glass-label">Anexo Digital (Opcional)</label>
                <div style={{ position: "relative" }}>
                  <input id="file-upload-salida" type="file" onChange={(e) => setArchivo(e.target.files[0])} style={{ display: "none" }} />
                  <label htmlFor="file-upload-salida" className="glass-input" style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", justifyContent: "center", color: archivo ? "#fff" : "var(--text-soft)", border: archivo ? "1px solid #6d9e70" : "1px dashed rgba(109, 158, 112, 0.5)" }}>
                    <FileUp size={18} color={archivo ? "#6d9e70" : "var(--text-muted)"} />
                    {archivo ? archivo.name : "Seleccionar archivo..."}
                  </label>
                </div>
              </div>

              <div className="col-12">
                <label className="glass-label">Asunto *</label>
                <textarea 
                  className="glass-input" 
                  name="asunto" 
                  value={form.asunto} 
                  onChange={cambiar} 
                  required 
                  placeholder="Descripción del asunto..." 
                  rows="3"
                  style={{ resize: "none" }}
                ></textarea>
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
                        background: prioridad === p ? "#6d9e70" : "transparent",
                        color: prioridad === p ? "#fff" : "var(--text-soft)",
                        borderColor: prioridad === p ? "#6d9e70" : "var(--glass-border)"
                      }}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-12" style={{ marginTop: 24 }}>
                <div 
                  onClick={() => setRequiereFirma(!requiereFirma)}
                  style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", width: "fit-content" }}
                >
                  <div style={{
                    width: 20, height: 20, 
                    border: requiereFirma ? "2px solid var(--primary-color)" : "2px solid var(--text-muted)", 
                    borderRadius: 4, 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    background: "transparent",
                    transition: "all 0.2s ease"
                  }}>
                    {requiereFirma && <Check size={14} color="var(--primary-color)" strokeWidth={4} />}
                  </div>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-strong)", fontWeight: 500 }}>
                    Requerir firma autógrafa al entregar
                  </span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end", gap: 16 }}>
              <button className="glass-btn" type="button" onClick={() => {
                setForm({ remitente: "", destinatario: "", asunto: "", num_oficio: "" });
                setArchivo(null);
              }}>
                Limpiar
              </button>
              <button className="glass-btn glass-btn-primary" style={{ background: "#6d9e70", borderColor: "#6d9e70", padding: "12px 32px" }} type="submit">
                <Save size={18} /> Registrar Salida
              </button>
            </div>
          </form>
        </GlassCard>
      </div>

      {/* COLUMNA LATERAL - INFO Y ESTADÍSTICAS */}
      <div className="col-12 col-lg-4">
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          
          <GlassCard style={{ padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Info size={20} color="#6d9e70" />
              <h4 style={{ margin: 0, fontSize: "0.9rem", fontWeight: 600, letterSpacing: "1px" }}>INFORMACIÓN</h4>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 12 }}>
              Al registrar una salida, se asume que tu área está emitiendo el documento hacia otra dependencia o entidad.
            </p>
            <ul style={{ fontSize: "0.75rem", color: "var(--text-soft)", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>Captura correctamente el Número de Oficio institucional.</li>
              <li>Si requieres acuse firmado, asegúrate de marcar la casilla inferior.</li>
            </ul>
          </GlassCard>
          
        </div>
      </div>
    </div>
  );
}
