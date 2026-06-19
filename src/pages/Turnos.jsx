import { useEffect, useState } from "react";

import {
  obtenerTurnos,
  crearTurno
} from "../services/turnoService";

import {
  obtenerPacientes
} from "../services/pacienteService";

import {
  obtenerMedicos
} from "../services/medicoService";

function Turnos() {

  const [turnos, setTurnos] =
    useState([]);

  const [pacientes, setPacientes] =
    useState([]);

  const [medicos, setMedicos] =
    useState([]);

  const [nuevoTurno, setNuevoTurno] =
    useState({
      fecha: "",
      motivo: "",
      pacienteId: "",
      medicoId: ""
    });

  useEffect(() => {

    cargarDatos();

  }, []);

  const cargarDatos = async () => {

    try {

      const listaTurnos =
        await obtenerTurnos();

      const listaPacientes =
        await obtenerPacientes();

      const listaMedicos =
        await obtenerMedicos();

      setTurnos(listaTurnos);
      setPacientes(listaPacientes);
      setMedicos(listaMedicos);

    } catch (error) {

      console.error(error);

    }

  };

  const guardarTurno = async (e) => {

    e.preventDefault();

    try {

      await crearTurno(nuevoTurno);

      alert("Turno creado");

      setNuevoTurno({
        fecha: "",
        motivo: "",
        pacienteId: "",
        medicoId: ""
      });

      cargarDatos();

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div>

      <h1>Turnos</h1>

      <form onSubmit={guardarTurno}>

        <input
          type="date"
          value={nuevoTurno.fecha}
          onChange={(e) =>
            setNuevoTurno({
              ...nuevoTurno,
              fecha: e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Motivo"
          value={nuevoTurno.motivo}
          onChange={(e) =>
            setNuevoTurno({
              ...nuevoTurno,
              motivo: e.target.value
            })
          }
          required
        />

        <br /><br />

        <select
          value={nuevoTurno.pacienteId}
          onChange={(e) =>
            setNuevoTurno({
              ...nuevoTurno,
              pacienteId: Number(e.target.value)
            })
          }
          required
        >

          <option value="">
            Seleccionar Paciente
          </option>

          {
            pacientes.map(
              paciente => (

                <option
                  key={paciente.id}
                  value={paciente.id}
                >
                  {paciente.nombre}
                  {" "}
                  {paciente.apellido}
                </option>

              )
            )
          }

        </select>

        <br /><br />

        <select
          value={nuevoTurno.medicoId}
          onChange={(e) =>
            setNuevoTurno({
              ...nuevoTurno,
              medicoId: Number(e.target.value)
            })
          }
          required
        >

          <option value="">
            Seleccionar Médico
          </option>

          {
            medicos.map(
              medico => (

                <option
                  key={medico.id}
                  value={medico.id}
                >
                  {medico.nombre}
                </option>

              )
            )
          }

        </select>

        <br /><br />

        <button type="submit">
          Guardar Turno
        </button>

      </form>

      <hr />

      {

        turnos.map(
          turno => (

            <div key={turno.id}>

              <h3>
                {turno.fecha}
              </h3>

              <p>
                Motivo:
                {" "}
                {turno.motivo}
              </p>

              <p>
                Paciente:
                {" "}
                {turno.pacienteNombre}
              </p>

              <p>
                Médico:
                {" "}
                {turno.medicoNombre}
              </p>

              <hr />

            </div>

          )
        )

      }

    </div>

  );

}

export default Turnos;