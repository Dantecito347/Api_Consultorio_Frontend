import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://localhost:8080/pacientes";

const getHeaders = () => ({
  headers: { Authorization: `Bearer ${getToken()}` }
});

export const obtenerPacientes = async () => {
  const response = await axios.get(API_URL, getHeaders());
  return response.data;
};

export const crearPaciente = async (paciente) => {
  const response = await axios.post(API_URL, paciente, getHeaders());
  return response.data;
};

export const actualizarPaciente = async (id, paciente) => {
  const response = await axios.put(`${API_URL}/${id}`, paciente, getHeaders());
  return response.data;
};

export const eliminarPaciente = async (id) => {
  await axios.delete(`${API_URL}/${id}`, getHeaders());
};