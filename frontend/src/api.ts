export interface Tarea {
    id?: string;
    titulo: string;
    descripcion: string;
    asignatura: string;
    fecha_entrega: string;
    prioridad: 'baja' | 'media' | 'alta';
    estado: 'pendiente' | 'en proceso' | 'finalizada';
}

const API_URL = "http://127.0.0.1:8000/tasks";

export const obtenerTareas = async (): Promise<Tarea[]> => {
    try {
        const respuesta = await fetch(API_URL);
        return await respuesta.json();
    } catch (error) {
        console.error("Error al obtener tareas:", error);
        return [];
    }
};

export const crearTarea = async (tarea: Tarea): Promise<Tarea | null> => {
    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(tarea)
        });
        return await respuesta.json();
    } catch (error) {
        console.error("Error al crear tarea:", error);
        return null;
    }
};

export const eliminarTarea = async (id: string): Promise<boolean> => {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        return respuesta.ok;
    } catch (error) {
        console.error("Error al eliminar tarea:", error);
        return false;
    }
};