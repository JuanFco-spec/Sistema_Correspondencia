import React from "react";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      marginTop: "auto",
      padding: "24px 40px",
      borderTop: "1px solid rgba(140, 90, 255, 0.2)",
      background: "var(--glass-bg-strong)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "var(--text-muted)",
      fontSize: "0.75rem",
      fontFamily: '"Montserrat", sans-serif',
      letterSpacing: "1px",
      textTransform: "uppercase"
    }}>
      <div>
        &copy; {new Date().getFullYear()} SoAirBy! Correspondencia.
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Shield size={16} color="var(--primary-color)" />
        <span style={{ color: "var(--text-soft)", fontWeight: 500 }}>Uso Exclusivo Gubernamental</span>
      </div>
    </footer>
  );
}
