import { obtenerTareas, crearTarea, eliminarTarea } from './api';
import type { Tarea } from './api';

const app = document.querySelector<HTMLDivElement>('#app')!;

const renderUI = async () => {
    app.innerHTML = `
        <div class="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
            <header class="mb-8">
                <h1 class="text-3xl font-black text-slate-800">TaskCampus</h1>
                <p class="text-slate-500">Sistema de gestión de tareas académicas</p>
            </header>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                    <h2 class="text-xl font-bold text-slate-800 mb-4">Registrar Tarea</h2>
                    <form id="form-tarea" class="space-y-4">
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-1">Título</label>
                            <input type="text" id="titulo" required class="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-1">Descripción</label>
                            <textarea id="descripcion" required class="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-1">Asignatura</label>
                            <input type="text" id="asignatura" required class="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-1">Fecha de Entrega</label>
                            <input type="date" id="fecha" required class="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-1">Prioridad</label>
                                <select id="prioridad" class="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                                    <option value="baja">Baja</option>
                                    <option value="media">Media</option>
                                    <option value="alta">Alta</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-slate-700 mb-1">Estado</label>
                                <select id="estado" class="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                                    <option value="pendiente">Pendiente</option>
                                    <option value="en proceso">En proceso</option>
                                    <option value="finalizada">Finalizada</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors mt-2">
                            Guardar Tarea
                        </button>
                    </form>
                </div>

                <div class="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h2 class="text-xl font-bold text-slate-800 mb-4">Mis Tareas</h2>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-sm text-slate-600">
                            <thead class="bg-slate-50 text-slate-800 border-b border-slate-200">
                                <tr>
                                    <th class="px-4 py-3 font-semibold">Título</th>
                                    <th class="px-4 py-3 font-semibold">Asignatura</th>
                                    <th class="px-4 py-3 font-semibold">Fecha</th>
                                    <th class="px-4 py-3 font-semibold">Prioridad</th>
                                    <th class="px-4 py-3 font-semibold">Estado</th>
                                    <th class="px-4 py-3 font-semibold text-center">Acción</th>
                                </tr>
                            </thead>
                            <tbody id="tabla-tareas" class="divide-y divide-slate-100">
                                </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;

    cargarTareasEnTabla();
    configurarFormulario();
};

const cargarTareasEnTabla = async () => {
    const tbody = document.getElementById('tabla-tareas');
    if (!tbody) return;

    tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4">Cargando tareas...</td></tr>';
    
    const tareas = await obtenerTareas();
    tbody.innerHTML = '';

    if (tareas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-slate-400">No hay tareas registradas.</td></tr>';
        return;
    }

    tareas.forEach(tarea => {
        const tr = document.createElement('tr');
        tr.classList.add('hover:bg-slate-50');
        
        tr.innerHTML = `
            <td class="px-4 py-3 font-medium text-slate-800">${tarea.titulo}</td>
            <td class="px-4 py-3">${tarea.asignatura}</td>
            <td class="px-4 py-3">${tarea.fecha_entrega}</td>
            <td class="px-4 py-3">
                <span class="px-2 py-1 rounded-full text-xs font-semibold ${
                    tarea.prioridad === 'alta' ? 'bg-red-100 text-red-700' : 
                    tarea.prioridad === 'media' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                }">${tarea.prioridad.toUpperCase()}</span>
            </td>
            <td class="px-4 py-3">${tarea.estado}</td>
            <td class="px-4 py-3 text-center">
                <button data-id="${tarea.id}" class="btn-eliminar text-red-500 hover:text-red-700 font-semibold px-2 py-1 bg-red-50 rounded-lg">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Agregar eventos a los botones de eliminar
    document.querySelectorAll('.btn-eliminar').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = (e.target as HTMLButtonElement).dataset.id;
            if (id && confirm('¿Estás seguro de eliminar esta tarea?')) {
                const exito = await eliminarTarea(id);
                if (exito) cargarTareasEnTabla();
            }
        });
    });
};

const configurarFormulario = () => {
    const form = document.getElementById('form-tarea') as HTMLFormElement;
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nuevaTarea: Tarea = {
            titulo: (document.getElementById('titulo') as HTMLInputElement).value.trim(),
            descripcion: (document.getElementById('descripcion') as HTMLTextAreaElement).value.trim(),
            asignatura: (document.getElementById('asignatura') as HTMLInputElement).value.trim(),
            fecha_entrega: (document.getElementById('fecha') as HTMLInputElement).value,
            prioridad: (document.getElementById('prioridad') as HTMLSelectElement).value as 'baja' | 'media' | 'alta',
            estado: (document.getElementById('estado') as HTMLSelectElement).value as 'pendiente' | 'en proceso' | 'finalizada'
        };

        const creada = await crearTarea(nuevaTarea);
        if (creada) {
            form.reset();
            cargarTareasEnTabla();
        } else {
            alert('Ocurrió un error al guardar la tarea.');
        }
    });
};

// Iniciar la aplicación
document.addEventListener('DOMContentLoaded', renderUI);