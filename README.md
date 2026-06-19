# Consultorio Médico - Frontend

Frontend desarrollado con React y Vite para consumir la API REST del proyecto Consultorio Médico.

Permite administrar pacientes, médicos y turnos desde una interfaz web con autenticación JWT.

---

## Tecnologías utilizadas

* React
* Vite
* JavaScript
* Axios
* React Router DOM
* CSS
* HTML5

---

## Funcionalidades implementadas

### Autenticación

* Pantalla de Login
* Autenticación con usuario y contraseña
* Almacenamiento de token JWT en localStorage
* Rutas protegidas: redirige al login si no hay sesión activa

### Pacientes

* Crear pacientes
* Listar pacientes
* Editar pacientes
* Eliminar pacientes

### Médicos

* Crear médicos
* Listar médicos
* Editar médicos
* Eliminar médicos

### Turnos

* Crear turnos
* Listar turnos
* Seleccionar paciente
* Seleccionar médico

---

## Estructura del proyecto

```
src/
  components/
    Navbar.jsx
  pages/
    Inicio.jsx
    Login.jsx
    Pacientes.jsx
    Medicos.jsx
    Turnos.jsx
  services/
    authService.js
    pacienteService.js
    medicoService.js
    turnoService.js
  assets/
```

---

## Páginas disponibles

### Login

Pantalla de inicio de sesión. Redirige al sistema tras autenticarse correctamente.

### Inicio

Pantalla principal del sistema.

### Pacientes

Gestión completa de pacientes. Requiere autenticación.

### Médicos

Gestión completa de médicos. Requiere autenticación.

### Turnos

Gestión de turnos médicos. Requiere autenticación.

---

## Requisitos

* Node.js 18 o superior
* npm

---

## Instalación

### Instalar dependencias

Desde la carpeta API1-consultorio-frontend ejecutar:

npm install

---

## Ejecutar proyecto

npm run dev

Por defecto se abrirá en:

http://localhost:5173

---

## Conexión con Backend

El frontend consume la API desarrollada en Spring Boot:

http://localhost:8080

Antes de iniciar el frontend debe estar ejecutándose el backend.

Cada request envía automáticamente el token JWT en el header:

Authorization: Bearer {token}

---

## Estado actual

Proyecto funcional con:

* Login con autenticación JWT
* Rutas protegidas implementadas
* CRUD de Pacientes
* CRUD de Médicos
* Gestión de Turnos
* Integración con API REST Spring Boot

## Repositorios

Backend: https://github.com/Marcos-MEG-H44/consultorio-api

Frontend: https://github.com/Marcos-MEG-H44/API1-consultorio-frontend

## Credenciales de prueba

Usuario: marcos
Contraseña: password

Desarrollado como trabajo práctico para la materia Programación / Desarrollo de Aplicaciones.


