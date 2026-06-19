import axios from "axios";
import { getToken } from "./authService";

const API = "http://localhost:8080/medicos";

const getHeaders = () => ({
  headers: { Authorization: `Bearer ${getToken()}` }
});

export const obtenerMedicos = async () => {
  const response = await axios.get(API, getHeaders());
  return response.data;
};

export const crearMedico = async (medico) => {
  const response = await axios.post(API, medico, getHeaders());
  return response.data;
};

export const actualizarMedico = async (id, medico) => {
  const response = await axios.put(`${API}/${id}`, medico, getHeaders());
  return response.data;
};

export const eliminarMedico = async (id) => {
  await axios.delete(`${API}/${id}`, getHeaders());
};

export const buscarPorEspecialidad = async (especialidad) => {
  const response = await axios.get(
    `${API}/buscar?especialidad=${especialidad}`,
    getHeaders()
  );
  return response.data;
};