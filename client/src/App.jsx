import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Inicio from "./pages/Inicio";
import RegistroEntrada from "./pages/RegistroEntrada";
import RegistroSalida from "./pages/RegistroSalida";
import RegistroConfidencial from "./pages/RegistroConfidencial";
import Fichas from "./pages/Fichas";
import Rechazos from "./pages/Rechazos";
import Buscar from "./pages/Buscar";
import Catalogos from "./pages/Catalogos";
import Usuarios from "./pages/Usuarios";

import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

const REG = ["administrador", "encargado", "personal_uc"];

function P({ children, roles }) {
  return (
    <ProtectedRoute roles={roles}>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<P><Inicio /></P>} />
        <Route path="/entrada" element={<P roles={REG}><RegistroEntrada /></P>} />
        <Route path="/salida" element={<P roles={REG}><RegistroSalida /></P>} />
        <Route path="/confidencial" element={<P roles={REG}><RegistroConfidencial /></P>} />
        <Route path="/fichas" element={<P roles={REG}><Fichas /></P>} />
        <Route path="/rechazos" element={<P roles={REG}><Rechazos /></P>} />
        <Route path="/buscar" element={<P><Buscar /></P>} />
        <Route path="/catalogos" element={<P roles={["administrador"]}><Catalogos /></P>} />
        <Route path="/usuarios" element={<P roles={["administrador"]}><Usuarios /></P>} />
      </Routes>
    </AuthProvider>
  );
}
