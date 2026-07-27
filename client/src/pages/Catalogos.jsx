import { useState, useEffect } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { Building, Users, Plus, Trash2, Edit3, Briefcase, MapPin, Hash, CheckCircle, AlertTriangle } from "lucide-react";

export default function Catalogos() {
  const [areas, setAreas] = useState([]);
  const [destinatarios, setDestinatarios] = useState([]);
  const [area, setArea] = useState({ nombre: "", persona_asignada: "" });
  const [dest, setDest] = useState({ nombre: "", cargo: "", institucion: "", domicilio: "" });
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const cargar = async () => {
    try {
      setAreas(await api.get("/catalogos/areas"));
      setDestinatarios(await api.get("/catalogos/destinatarios"));
    } catch (err) { setError(err.message); }
  };
  useEffect(() => { cargar(); }, []);

  const guardarArea = async (e) => {
    e.preventDefault(); setError(""); setMsg("");
    try { 
      await api.post("/catalogos/areas", area); 
      setMsg("Área registrada correctamente");
      setArea({ nombre: "", persona_asignada: "" }); 
      cargar(); 
    }
    catch (err) { setError(err.message); }
  };
  const borrarArea = async (id) => { 
    try { await api.del("/catalogos/areas/" + id); cargar(); } 
    catch (err) { setError(err.message); } 
  };

  const guardarDest = async (e) => {
    e.preventDefault(); setError(""); setMsg("");
    try { 
      await api.post("/catalogos/destinatarios", dest); 
      setMsg("Destinatario registrado correctamente");
      setDest({ nombre: "", cargo: "", institucion: "", domicilio: "" }); 
      cargar(); 
    }
    catch (err) { setError(err.message); }
  };
  const borrarDest = async (id) => { 
    try { await api.del("/catalogos/destinatarios/" + id); cargar(); } 
    catch (err) { setError(err.message); } 
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      
      {/* SECCIÓN DE ESTADÍSTICAS RÁPIDAS */}
      <div className="row g-4">
        <div className="col-12 col-md-6">
          <GlassCard style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ padding: 16, background: "rgba(140, 90, 255, 0.15)", borderRadius: "12px" }}>
              <Building size={32} color="var(--primary-color)" />
            </div>
            <div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>Áreas / Unidades</div>
              <div style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-strong)", lineHeight: 1 }}>{areas.length}</div>
            </div>
          </GlassCard>
        </div>
        <div className="col-12 col-md-6">
          <GlassCard style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ padding: 16, background: "rgba(109, 158, 112, 0.15)", borderRadius: "12px" }}>
              <Users size={32} color="#6d9e70" />
            </div>
            <div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>Destinatarios Frec.</div>
              <div style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-strong)", lineHeight: 1 }}>{destinatarios.length}</div>
            </div>
          </GlassCard>
        </div>
      </div>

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

      <div className="row g-4">
        {/* CATÁLOGO DE ÁREAS */}
        <div className="col-lg-6">
          <GlassCard style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Building size={24} color="var(--primary-color)" />
              <div>
                <div className="titulo-seccion" style={{ fontSize: "1.2rem", margin: 0 }}>Áreas y Unidades</div>
                <div className="subtitulo" style={{ margin: 0 }}>Catálogo interno de la dependencia</div>
              </div>
            </div>
            
            <form onSubmit={guardarArea} className="row g-2 align-items-end" style={{ marginBottom: 20 }}>
              <div className="col-12">
                <label className="glass-label">Nombre del Área *</label>
                <div style={{ position: "relative" }}>
                  <input className="glass-input" value={area.nombre} onChange={(e) => setArea({ ...area, nombre: e.target.value })} required style={{ paddingLeft: 38, marginBottom: 0 }} />
                  <Building size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
                </div>
              </div>
              <div className="col-12 col-md-8">
                <label className="glass-label">Titular / Persona Asignada</label>
                <div style={{ position: "relative" }}>
                  <input className="glass-input" value={area.persona_asignada} onChange={(e) => setArea({ ...area, persona_asignada: e.target.value })} style={{ paddingLeft: 38, marginBottom: 0 }} />
                  <Users size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
                </div>
              </div>
              <div className="col-12 col-md-4">
                <button className="glass-btn glass-btn-primary" style={{ width: "100%" }} type="submit">
                  <Plus size={16} /> Añadir
                </button>
              </div>
            </form>
            
            <div className="glass-table-container" style={{ flex: 1 }}>
              <table className="glass-table">
                <thead>
                  <tr>
                    <th>Nombre de Área</th>
                    <th>Titular / Enlace</th>
                    <th style={{ textAlign: "center" }}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {areas.map((a) => (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 600 }}>{a.nombre}</td>
                      <td>{a.persona_asignada || <span style={{ color: "var(--text-muted)" }}>Sin asignar</span>}</td>
                      <td style={{ textAlign: "center" }}>
                        <button className="glass-btn glass-btn-sm" style={{ color: "var(--danger-color)", borderColor: "var(--danger-color)", padding: "4px 8px" }} onClick={() => borrarArea(a.id)} title="Eliminar">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {areas.length === 0 && <tr><td colSpan="3" style={{ textAlign: "center", padding: 20 }}>No hay áreas registradas</td></tr>}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>

        {/* CATÁLOGO DE DESTINATARIOS */}
        <div className="col-lg-6">
          <GlassCard style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Users size={24} color="#6d9e70" />
              <div>
                <div className="titulo-seccion" style={{ fontSize: "1.2rem", margin: 0 }}>Destinatarios Frecuentes</div>
                <div className="subtitulo" style={{ margin: 0 }}>Dependencias externas o ciudadanos</div>
              </div>
            </div>
            
            <form onSubmit={guardarDest} className="row g-2 align-items-end" style={{ marginBottom: 20 }}>
              <div className="col-12 col-md-6">
                <label className="glass-label">Nombre / Razón Social *</label>
                <div style={{ position: "relative" }}>
                  <input className="glass-input" value={dest.nombre} onChange={(e) => setDest({ ...dest, nombre: e.target.value })} required style={{ paddingLeft: 38, marginBottom: 0 }} />
                  <Users size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <label className="glass-label">Institución</label>
                <div style={{ position: "relative" }}>
                  <input className="glass-input" value={dest.institucion} onChange={(e) => setDest({ ...dest, institucion: e.target.value })} style={{ paddingLeft: 38, marginBottom: 0 }} />
                  <Building size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <label className="glass-label">Cargo</label>
                <div style={{ position: "relative" }}>
                  <input className="glass-input" value={dest.cargo} onChange={(e) => setDest({ ...dest, cargo: e.target.value })} style={{ paddingLeft: 38, marginBottom: 0 }} />
                  <Briefcase size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <label className="glass-label">Domicilio</label>
                <div style={{ position: "relative", display: "flex", gap: 8 }}>
                  <div style={{ position: "relative", flex: 1 }}>
                    <input className="glass-input" value={dest.domicilio} onChange={(e) => setDest({ ...dest, domicilio: e.target.value })} style={{ paddingLeft: 38, marginBottom: 0 }} />
                    <MapPin size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
                  </div>
                  <button className="glass-btn glass-btn-primary" style={{ background: "#6d9e70", borderColor: "#6d9e70", padding: "0 16px", height: "42px" }} type="submit">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </form>
            
            <div className="glass-table-container" style={{ flex: 1 }}>
              <table className="glass-table">
                <thead>
                  <tr>
                    <th>Nombre y Cargo</th>
                    <th>Institución</th>
                    <th style={{ textAlign: "center" }}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {destinatarios.map((d) => (
                    <tr key={d.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{d.nombre}</div>
                        <div style={{ fontSize: "0.7rem", color: "var(--text-soft)" }}>{d.cargo || "Sin cargo"}</div>
                      </td>
                      <td>{d.institucion || <span style={{ color: "var(--text-muted)" }}>Particular</span>}</td>
                      <td style={{ textAlign: "center" }}>
                        <button className="glass-btn glass-btn-sm" style={{ color: "var(--danger-color)", borderColor: "var(--danger-color)", padding: "4px 8px" }} onClick={() => borrarDest(d.id)} title="Eliminar">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {destinatarios.length === 0 && <tr><td colSpan="3" style={{ textAlign: "center", padding: 20 }}>No hay destinatarios registrados</td></tr>}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
