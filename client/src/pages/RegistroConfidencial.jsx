import { useState } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { Lock, Save, ShieldAlert, CheckCircle, AlertTriangle, Package, Check } from "lucide-react";

export default function RegistroConfidencial() {
  const [form, setForm] = useState({ remitente: "", destinatario: "", recibido_por: "" });
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState("");
  
  const [selloIntacto, setSelloIntacto] = useState(true);
  const [paqueteria, setPaqueteria] = useState("");

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError(""); setMsg(null);
    try {
      // In a real system, we would also send selloIntacto and paqueteria
      const data = await api.post("/correspondencia/confidencial", form);
      setMsg("Pieza confidencial registrada con folio " + data.folio + " (sin abrir)");
      setForm({ remitente: "", destinatario: "", recibido_por: "" });
      setPaqueteria("");
      setSelloIntacto(true);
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
            <Lock size={28} color="#d4a373" />
            <div className="titulo-seccion" style={{ margin: 0 }}>Sobre Confidencial</div>
          </div>
          <div className="subtitulo">Registro de correspondencia clasificada o personal</div>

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
                <label className="glass-label">Remitente (del sobre) *</label>
                <input className="glass-input" name="remitente" value={form.remitente} onChange={cambiar} required placeholder="Datos externos del remitente" />
              </div>
              <div className="col-md-6">
                <label className="glass-label">Destinatario *</label>
                <input className="glass-input" name="destinatario" value={form.destinatario} onChange={cambiar} required placeholder="Funcionario o Área destino" />
              </div>
              
              <div className="col-md-6">
                <label className="glass-label">Servicio de Mensajería / Paquetería</label>
                <div style={{ position: "relative" }}>
                  <input className="glass-input" value={paqueteria} onChange={(e) => setPaqueteria(e.target.value)} placeholder="Ej. DHL, Correos, Personal" style={{ paddingLeft: 38 }} />
                  <Package size={18} style={{ position: "absolute", left: 14, top: 11, color: "var(--text-muted)" }} />
                </div>
              </div>

              <div className="col-md-6">
                <label className="glass-label">Recibido por (Ventanilla)</label>
                <input className="glass-input" name="recibido_por" value={form.recibido_por} onChange={cambiar} placeholder="Nombre de quien recibe" />
              </div>
            </div>

            {/* SEPARADOR VISUAL PARA OPCIONES AVANZADAS */}
            <div style={{ marginTop: 30, marginBottom: 20, borderBottom: "1px solid rgba(140, 90, 255, 0.1)" }}></div>

              <div className="col-12" style={{ marginTop: 24 }}>
                <div 
                  onClick={() => setSelloIntacto(!selloIntacto)}
                  style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", width: "fit-content" }}
                >
                  <div style={{
                    width: 20, height: 20, 
                    border: selloIntacto ? "2px solid #d4a373" : "2px solid var(--text-muted)", 
                    borderRadius: 4, 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    background: "transparent",
                    transition: "all 0.2s ease"
                  }}>
                    {selloIntacto && <Check size={14} color="#d4a373" strokeWidth={4} />}
                  </div>
                  <span style={{ fontSize: "0.9rem", color: selloIntacto ? "var(--text-strong)" : "var(--danger-color)", fontWeight: 500 }}>
                    El sobre viene cerrado y sus sellos/envolturas están intactos
                  </span>
                </div>
              </div>

            <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end", gap: 16 }}>
              <button className="glass-btn" type="button" onClick={() => {
                setForm({ remitente: "", destinatario: "", recibido_por: "" });
                setPaqueteria("");
                setSelloIntacto(true);
              }}>
                Limpiar
              </button>
              <button className="glass-btn glass-btn-primary" style={{ background: "#d4a373", borderColor: "#d4a373", padding: "12px 32px" }} type="submit">
                <Save size={18} /> Registrar Confidencial
              </button>
            </div>
          </form>
        </GlassCard>
      </div>

      {/* COLUMNA LATERAL - INFO Y ESTADÍSTICAS */}
      <div className="col-12 col-lg-4">
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          
          <GlassCard style={{ padding: "20px", borderColor: "rgba(212, 163, 115, 0.3)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <ShieldAlert size={20} color="#d4a373" />
              <h4 style={{ margin: 0, fontSize: "0.9rem", fontWeight: 600, letterSpacing: "1px", color: "#d4a373" }}>PROTOCOLO DE SEGURIDAD</h4>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 12 }}>
              Al tratarse de correspondencia <strong>confidencial o personal</strong>, el contenido del sobre <strong>JAMÁS</strong> debe abrirse en ventanilla.
            </p>
            <ul style={{ fontSize: "0.75rem", color: "var(--text-soft)", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>Solo captura los datos que vengan en la parte exterior (remitente y destinatario).</li>
              <li>El sistema generará un estatus especial ("CONFIDENCIAL_SIN_ABRIR").</li>
              <li>Verifica visualmente si el paquete o sobre tiene signos de haber sido manipulado y desmarca la casilla inferior si es el caso.</li>
            </ul>
          </GlassCard>
          
        </div>
      </div>
    </div>
  );
}
