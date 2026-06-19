import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://localhost:8080/turnos";

const getHeaders = () => ({
  headers: { Authorization: `Bearer ${getToken()}` }
});

export const obtenerTurnos = async () => {
  const response = await axios.get(API_URL, getHeaders());
  return response.data;
};

export const crearTurno = async (turno) => {
  const response = await axios.post(API_URL, turno, getHeaders());
  return response.data;
};

export const actualizarTurno = async (id, turno) => {
  const response = await axios.put(`${API_URL}/${id}`, turno, getHeaders());
  return response.data;
};

export const eliminarTurno = async (id) => {
  await axios.delete(`${API_URL}/${id}`, getHeaders());
};