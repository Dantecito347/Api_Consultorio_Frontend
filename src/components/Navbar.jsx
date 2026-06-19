import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Consultorio Médico</h2>

      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/pacientes">Pacientes</Link>
        </li>

        <li>
          <Link to="/medicos">Médicos</Link>
        </li>

        <li>
          <Link to="/turnos">Turnos</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;