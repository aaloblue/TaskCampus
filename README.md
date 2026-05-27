# TaskCampus - Gestión de Tareas Académicas

## Descripción del Proyecto
Sistema web para que un estudiante registre sus tareas académicas y controle su estado.

## Integrantes del grupo
- Angel Loayza

## Instalación del Backend (Python)
1. Ingresar a la carpeta del backend: `cd backend`
2. Crear el entorno virtual: `python -m venv venv`
3. Activar el entorno virtual: `.\venv\Scripts\activate`
4. Instalar las dependencias: `pip install fastapi uvicorn pydantic`
5. Ejecutar el servidor: `uvicorn main:app --reload`
El backend estará disponible en http://127.0.0.1:8000

## Instalación del Frontend (TypeScript)
1. Ingresar a la carpeta del frontend: `cd frontend`
2. Instalar los paquetes de Node: `npm install`
3. Ejecutar el entorno de desarrollo: `npm run dev`
El frontend estará disponible en el puerto indicado en la consola (por defecto http://localhost:5173).

## Endpoints Disponibles
- GET /tasks : Listar todas las tareas.
- GET /tasks/{id} : Consultar una tarea específica.
- POST /tasks : Crear una nueva tarea.
- PUT /tasks/{id} : Actualizar una tarea existente.
- DELETE /tasks/{id} : Eliminar una tarea.
- GET /tasks/summary : Mostrar un resumen estadístico de las tareas.
Versión 1.0