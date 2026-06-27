import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Consultorio - UTN</h2>

      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/pacientes">Paciente</Link>
        </li>

        <li>
          <Link to="/medicos">Médico</Link>
        </li>

        <li>
          <Link to="/turnos">Turno</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;