import { useEffect, useState } from "react";

import {
  obtenerPacientes,
  crearPaciente,
  actualizarPaciente,
  eliminarPaciente
} from "../services/pacienteService";

function Pacientes() {

  const [pacientes, setPacientes] =
    useState([]);

  const [editandoId, setEditandoId] =
    useState(null);

  const [nuevoPaciente, setNuevoPaciente] =
    useState({
      nombre: "",
      apellido: "",
      dni: "",
      telefono: ""
    });

  useEffect(() => {

    cargarPacientes();

  }, []);

  const cargarPacientes = async () => {

    try {

      const datos =
        await obtenerPacientes();

      setPacientes(datos);

    } catch (error) {

      console.error(error);

    }

  };

  const guardarPaciente = async (e) => {

    e.preventDefault();

    try {

      if (editandoId) {

        await actualizarPaciente(
          editandoId,
          nuevoPaciente
        );

        alert(
          "Paciente actualizado"
        );

        setEditandoId(null);

      } else {

        await crearPaciente(
          nuevoPaciente
        );

        alert(
          "Paciente creado"
        );

      }

      setNuevoPaciente({
        nombre: "",
        apellido: "",
        dni: "",
        telefono: ""
      });

      cargarPacientes();

    } catch (error) {

      console.error(error);

    }

  };

  const editarPaciente = (paciente) => {

    setNuevoPaciente({
      nombre: paciente.nombre,
      apellido: paciente.apellido,
      dni: paciente.dni,
      telefono: paciente.telefono
    });

    setEditandoId(
      paciente.id
    );

  };

  const borrarPaciente = async (id) => {

    const confirmar =
      window.confirm(
        "¿Eliminar paciente?"
      );

    if (!confirmar) return;

    try {

      await eliminarPaciente(id);

      cargarPacientes();

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div>

      <h1>Pacientes</h1>

      <form onSubmit={guardarPaciente}>

        <input
          type="text"
          placeholder="Nombre"
          value={nuevoPaciente.nombre}
          onChange={(e) =>
            setNuevoPaciente({
              ...nuevoPaciente,
              nombre: e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Apellido"
          value={nuevoPaciente.apellido}
          onChange={(e) =>
            setNuevoPaciente({
              ...nuevoPaciente,
              apellido: e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="DNI"
          value={nuevoPaciente.dni}
          onChange={(e) =>
            setNuevoPaciente({
              ...nuevoPaciente,
              dni: e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Teléfono"
          value={nuevoPaciente.telefono}
          onChange={(e) =>
            setNuevoPaciente({
              ...nuevoPaciente,
              telefono: e.target.value
            })
          }
          required
        />

        <br /><br />

        <button type="submit">

          {editandoId
            ? "Actualizar Paciente"
            : "Guardar Paciente"}

        </button>

      </form>

      <hr />

      {

        pacientes.map(
          paciente => (

            <div
              key={paciente.id}
            >

              <h3>
                {paciente.nombre}
                {" "}
                {paciente.apellido}
              </h3>

              <p>
                DNI:
                {" "}
                {paciente.dni}
              </p>

              <p>
                Teléfono:
                {" "}
                {paciente.telefono}
              </p>

              <button
                onClick={() =>
                  editarPaciente(
                    paciente
                  )
                }
              >
                Editar
              </button>

              {" "}

              <button
                onClick={() =>
                  borrarPaciente(
                    paciente.id
                  )
                }
              >
                Eliminar
              </button>

              <hr />

            </div>

          )
        )

      }

    </div>

  );

}

export default Pacientes;