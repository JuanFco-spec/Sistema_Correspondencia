import { useState, useEffect } from "react";
import { api } from "../services/api";
import GlassCard from "../components/GlassCard";
import { Users, UserPlus, Mail, Phone, Lock, UserCheck, Shield, CheckCircle, AlertTriangle, Key, Building2 } from "lucide-react";

const ROLES = [
  { valor: "administrador", texto: "Administrador del Sistema" },
  { valor: "encargado", texto: "Encargado de Correspondencia" },
  { valor: "personal_uc", texto: "Personal de la Unidad Central (UC)" },
  { valor: "personal_uaaa", texto: "Personal de Áreas Adjuntas (UA/AA)" },
];

export default function Usuarios() {
  const [form, setForm] = useState({
    nombre: "", apellido: "", correo: "", telefono: "", usuario: "", password: "", rol: "personal_uc", area_id: "",
  });
  const [lista, setLista] = useState([]);
  const [areas, setAreas] = useState([]);   // HU-23: catálogo de áreas para asignar a UA/AA
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const cargar = () => api.get("/usuarios").then(setLista).catch((e) => setError(e.message));
  useEffect(() => {
    cargar();
    api.get("/catalogos/areas").then(setAreas).catch(() => {});
  }, []);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError(""); setMsg("");
    try {
      // Solo mandamos area_id cuando el rol es UA/AA; para los demás va como null.
      const payload = { ...form, area_id: form.rol === "personal_uaaa" ? form.area_id || null : null };
      const data = await api.post("/usuarios", payload);
      setMsg("Usuario creado exitosamente: " + data.usuario);
      setForm({ nombre: "", apellido: "", correo: "", telefono: "", usuario: "", password: "", rol: "personal_uc", area_id: "" });
      cargar();
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="row g-4">
      {/* FORMULARIO DE ALTA */}
      <div className="col-12 col-lg-4">
        <GlassCard style={{ height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <UserPlus size={28} color="var(--primary-color)" />
            <div className="titulo-seccion" style={{ margin: 0, fontSize: "1.4rem" }}>Alta de Usuario</div>
          </div>
          <div className="subtitulo">Registro de credenciales y roles</div>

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

          <form onSubmit={enviar} className="row g-3" style={{ marginTop: 10 }}>
            <div className="col-6">
              <label className="glass-label">Nombre *</label>
              <input className="glass-input" name="nombre" maxLength={20} value={form.nombre} onChange={cambiar} required />
            </div>
            <div className="col-6">
              <label className="glass-label">Apellido *</label>
              <input className="glass-input" name="apellido" maxLength={20} value={form.apellido} onChange={cambiar} required />
            </div>
            
            <div className="col-12">
              <label className="glass-label">Correo institucional *</label>
              <div style={{ position: "relative" }}>
                <input className="glass-input" type="email" name="correo" value={form.correo} onChange={cambiar} required style={{ paddingLeft: 38 }} />
                <Mail size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
              </div>
            </div>
            
            <div className="col-12">
              <label className="glass-label">Teléfono (Opcional)</label>
              <div style={{ position: "relative" }}>
                <input className="glass-input" name="telefono" value={form.telefono} onChange={cambiar} style={{ paddingLeft: 38 }} />
                <Phone size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
              </div>
            </div>

            <div style={{ width: "100%", height: "1px", background: "rgba(140,90,255,0.1)", margin: "10px 0" }}></div>

            <div className="col-12">
              <label className="glass-label">Nombre de Usuario *</label>
              <div style={{ position: "relative" }}>
                <input className="glass-input" name="usuario" value={form.usuario} onChange={cambiar} required placeholder="Ej. jrodriguez" style={{ paddingLeft: 38 }} />
                <UserCheck size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
              </div>
            </div>
            
            <div className="col-12">
              <label className="glass-label">Contraseña de acceso *</label>
              <div style={{ position: "relative" }}>
                <input className="glass-input" type="password" name="password" value={form.password} onChange={cambiar} required style={{ paddingLeft: 38 }} />
                <Lock size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
              </div>
            </div>
            
            <div className="col-12">
              <label className="glass-label">Rol del Sistema *</label>
              <div style={{ position: "relative" }}>
                <select className="glass-input glass-select" name="rol" value={form.rol} onChange={cambiar} style={{ paddingLeft: 38 }}>
                  {ROLES.map((r) => <option key={r.valor} value={r.valor}>{r.texto}</option>)}
                </select>
                <Shield size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
              </div>
            </div>

            {/* HU-23: Área asignada — solo aplica al Personal de UA/AA.
                Al ligarlo a un área, ese usuario verá luego únicamente la
                correspondencia dirigida a esa área. */}
            {form.rol === "personal_uaaa" && (
              <div className="col-12">
                <label className="glass-label">Área asignada *</label>
                <div style={{ position: "relative" }}>
                  <select className="glass-input glass-select" name="area_id" value={form.area_id} onChange={cambiar} required style={{ paddingLeft: 38 }}>
                    <option value="">Selecciona un área…</option>
                    {areas.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
                  </select>
                  <Building2 size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--text-muted)" }} />
                </div>
              </div>
            )}

            <div className="col-12" style={{ marginTop: 24 }}>
              <button className="glass-btn glass-btn-primary" type="submit" style={{ width: "100%", padding: "12px 0" }}>
                <Key size={18} /> Crear Cuenta
              </button>
            </div>
          </form>
        </GlassCard>
      </div>

      {/* TABLA DE USUARIOS */}
      <div className="col-12 col-lg-8">
        <GlassCard style={{ height: "100%", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Users size={24} color="var(--primary-color)" />
              <h3 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 600, letterSpacing: "1px" }}>Directorio de Usuarios</h3>
            </div>
            <div style={{ padding: "4px 12px", background: "rgba(140, 90, 255, 0.1)", borderRadius: "20px", fontSize: "0.8rem", color: "var(--primary-hover)", fontWeight: 600 }}>
              {lista.length} Registrados
            </div>
          </div>
          
          <div className="glass-table-container" style={{ flex: 1 }}>
            <table className="glass-table">
              <thead>
                <tr>
                  <th>Nombre Completo</th>
                  <th>Usuario</th>
                  <th>Contacto</th>
                  <th>Nivel de Acceso</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: "var(--text-strong)", display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(140, 90, 255, 0.2)", color: "var(--primary-hover)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 700 }}>
                          {u.nombre.charAt(0)}{u.apellido.charAt(0)}
                        </div>
                        {u.nombre} {u.apellido}
                      </div>
                    </td>
                    <td style={{ fontWeight: 700, color: "var(--text-strong)" }}>@{u.usuario}</td>
                    <td>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-soft)" }}>{u.correo}</div>
                      {u.telefono && <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{u.telefono}</div>}
                    </td>
                    <td>
                      <span style={{ 
                        fontSize: "0.65rem", padding: "4px 8px", borderRadius: "4px", 
                        background: u.rol === "administrador" ? "rgba(255, 92, 92, 0.15)" : "rgba(140, 90, 255, 0.15)",
                        color: u.rol === "administrador" ? "#ff5c5c" : "var(--primary-hover)",
                        fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px"
                      }}>
                        {u.rol.replace("_", " ")}
                      </span>
                      {u.area_nombre && (
                        <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                          <Building2 size={12} /> {u.area_nombre}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {lista.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center", padding: "40px 20px" }}>
                      <Users size={40} color="rgba(255,255,255,0.1)" style={{ marginBottom: 12 }} />
                      <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>No hay usuarios registrados.</div>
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
