import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { isAuthenticated } from "./services/authService";

import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import Pacientes from "./pages/Pacientes";
import Medicos from "./pages/Medicos";
import Turnos from "./pages/Turnos";

function RutaProtegida({ element }) {
  return isAuthenticated() ? element : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />

        <Route path="/pacientes" element={<RutaProtegida element={<Pacientes />} />} />
        <Route path="/medicos" element={<RutaProtegida element={<Medicos />} />} />
        <Route path="/turnos" element={<RutaProtegida element={<Turnos />} />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;