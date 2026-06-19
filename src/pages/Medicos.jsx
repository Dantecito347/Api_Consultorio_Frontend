import { useEffect, useState } from "react";

import {
  obtenerMedicos,
  crearMedico,
  actualizarMedico,
  eliminarMedico,
  buscarPorEspecialidad
} from "../services/medicoService";

function Medicos() {

  const [medicos, setMedicos] =
    useState([]);

  const [editandoId, setEditandoId] =
    useState(null);

  const [especialidadBusqueda,
    setEspecialidadBusqueda] =
    useState("");

  const [nuevoMedico,
    setNuevoMedico] =
    useState({
      nombre: "",
      especialidad: "",
      matricula: ""
    });

  useEffect(() => {

    cargarMedicos();

  }, []);

  const cargarMedicos =
    async () => {

      try {

        const datos =
          await obtenerMedicos();

        setMedicos(datos);

      } catch (error) {

        console.error(error);

      }

    };

  const guardarMedico =
    async (e) => {

      e.preventDefault();

      try {

        if (editandoId) {

          await actualizarMedico(
            editandoId,
            nuevoMedico
          );

          alert(
            "Médico actualizado"
          );

          setEditandoId(null);

        } else {

          await crearMedico(
            nuevoMedico
          );

          alert(
            "Médico creado"
          );

        }

        setNuevoMedico({
          nombre: "",
          especialidad: "",
          matricula: ""
        });

        cargarMedicos();

      } catch (error) {

        console.error(error);

      }

    };

  const editarMedico =
    (medico) => {

      setNuevoMedico({
        nombre: medico.nombre,
        especialidad:
          medico.especialidad,
        matricula:
          medico.matricula
      });

      setEditandoId(
        medico.id
      );

    };

  const borrarMedico =
    async (id) => {

      const confirmar =
        window.confirm(
          "¿Eliminar médico?"
        );

      if (!confirmar) return;

      try {

        await eliminarMedico(id);

        cargarMedicos();

      } catch (error) {

        console.error(error);

      }

    };

  const buscarEspecialidad =
    async () => {

      try {

        const datos =
          await buscarPorEspecialidad(
            especialidadBusqueda
          );

        setMedicos(datos);

      } catch (error) {

        console.error(error);

      }

    };

  return (

    <div>

      <h1>Médicos</h1>

      <form onSubmit={guardarMedico}>

        <input
          type="text"
          placeholder="Nombre"
          value={nuevoMedico.nombre}
          onChange={(e) =>
            setNuevoMedico({
              ...nuevoMedico,
              nombre:
                e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Especialidad"
          value={
            nuevoMedico.especialidad
          }
          onChange={(e) =>
            setNuevoMedico({
              ...nuevoMedico,
              especialidad:
                e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Matrícula"
          value={
            nuevoMedico.matricula
          }
          onChange={(e) =>
            setNuevoMedico({
              ...nuevoMedico,
              matricula:
                e.target.value
            })
          }
          required
        />

        <br /><br />

        <button type="submit">

          {editandoId
            ? "Actualizar Médico"
            : "Guardar Médico"}

        </button>

      </form>

      <hr />

      <h3>
        Buscar por especialidad
      </h3>

      <input
        type="text"
        value={
          especialidadBusqueda
        }
        onChange={(e) =>
          setEspecialidadBusqueda(
            e.target.value
          )
        }
      />

      <button
        onClick={
          buscarEspecialidad
        }
      >
        Buscar
      </button>

      <button
        onClick={
          cargarMedicos
        }
      >
        Mostrar Todos
      </button>

      <hr />

      {
        medicos.map(
          medico => (

            <div
              key={medico.id}
            >

              <h3>
                {medico.nombre}
              </h3>

              <p>
                Especialidad:
                {" "}
                {medico.especialidad}
              </p>

              <p>
                Matrícula:
                {" "}
                {medico.matricula}
              </p>

              <button
                onClick={() =>
                  editarMedico(
                    medico
                  )
                }
              >
                Editar
              </button>

              {" "}

              <button
                onClick={() =>
                  borrarMedico(
                    medico.id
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

export default Medicos;