import { useState, useEffect } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { XCircle, Ban, History, CheckCircle, AlertTriangle } from "lucide-react";

export default function Rechazos() {
  const [form, setForm] = useState({ tipo_pieza: "", motivo: "", entregada_por: "" });
  const [lista, setLista] = useState([]);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const cargar = () => api.get("/rechazos").then(setLista).catch(() => {});
  useEffect(() => { cargar(); }, []);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError(""); setMsg("");
    try {
      await api.post("/rechazos", form);
      setMsg("Rechazo registrado exitosamente");
      setForm({ tipo_pieza: "", motivo: "", entregada_por: "" });
      cargar();
    } catch (err) { setError(err.message); }
  };

  const fecha = (f) => new Date(f).toLocaleString("es-MX", { dateStyle: "short", timeStyle: "short" });

  return (
    <div className="row g-4">
      {/* FORMULARIO */}
      <div className="col-12 col-lg-5">
        <GlassCard style={{ height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <XCircle size={28} color="var(--danger-color)" />
            <div className="titulo-seccion" style={{ margin: 0, fontSize: "1.5rem" }}>Registrar Rechazo</div>
          </div>
          <div className="subtitulo">Piezas no oficiales o ajenas (Art. 13)</div>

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

          <form onSubmit={enviar} className="row g-4">
            <div className="col-12">
              <label className="glass-label">Tipo de pieza *</label>
              <div style={{ position: "relative" }}>
                <input className="glass-input" name="tipo_pieza" value={form.tipo_pieza} onChange={cambiar} placeholder="Ej. Folleto publicitario, Invitación, etc." style={{ paddingLeft: 38 }} required />
                <Ban size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
              </div>
            </div>
            <div className="col-12">
              <label className="glass-label">Motivo del rechazo *</label>
              <textarea 
                className="glass-input" 
                name="motivo" 
                value={form.motivo} 
                onChange={cambiar} 
                required 
                placeholder="Explica brevemente por qué no fue recibida..."
                rows="3"
                style={{ resize: "none" }}
              ></textarea>
            </div>
            <div className="col-12">
              <label className="glass-label">Persona o empresa que intentó entregar</label>
              <input className="glass-input" name="entregada_por" value={form.entregada_por} onChange={cambiar} placeholder="Nombre o paquetería" />
            </div>

            <div className="col-12" style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
              <button className="glass-btn glass-btn-danger" type="submit" style={{ padding: "12px 24px", width: "100%" }}>
                <Ban size={16} /> Confirmar Rechazo
              </button>
            </div>
          </form>
        </GlassCard>
      </div>

      {/* HISTORIAL */}
      <div className="col-12 col-lg-7">
        <GlassCard style={{ height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <History size={20} color="var(--primary-color)" />
            <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, letterSpacing: "1px" }}>HISTORIAL RECIENTE</h3>
          </div>
          
          <div className="glass-table-container">
            <table className="glass-table">
              <thead>
                <tr>
                  <th>Tipo de Pieza</th>
                  <th>Motivo</th>
                  <th>Entregó</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600 }}>{r.tipo_pieza}</td>
                    <td style={{ color: "var(--text-soft)" }}>{r.motivo}</td>
                    <td>{r.entregada_por || "No especificado"}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{fecha(r.fecha_hora)}</td>
                  </tr>
                ))}
                {lista.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
                      No se han registrado rechazos recientemente.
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
