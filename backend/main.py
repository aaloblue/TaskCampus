from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from enum import Enum
import json
import uuid
from datetime import date
import os

app = FastAPI(title="TaskCampus API")

# Habilitar CORS para que el frontend pueda conectarse
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

FILE_NAME = "tareas.json"

# --- Validaciones y Modelos ---
class Prioridad(str, Enum):
    baja = "baja"
    media = "media"
    alta = "alta"

class Estado(str, Enum):
    pendiente = "pendiente"
    en_proceso = "en proceso"
    finalizada = "finalizada"

class TareaBase(BaseModel):
    titulo: str
    descripcion: str
    asignatura: str
    fecha_entrega: date
    prioridad: Prioridad
    estado: Estado

class Tarea(TareaBase):
    id: str

# --- Funciones Auxiliares JSON ---
def read_tareas() -> list:
    if not os.path.exists(FILE_NAME):
        return []
    with open(FILE_NAME, "r", encoding="utf-8") as f:
        return json.load(f)

def write_tareas(tareas: list):
    with open(FILE_NAME, "w", encoding="utf-8") as f:
        json.dump(tareas, f, indent=4, ensure_ascii=False)

# --- Endpoints ---

@app.get("/tasks", response_model=List[Tarea])
def listar_tareas():
    return read_tareas()

@app.get("/tasks/summary")
def mostrar_resumen():
    tareas = read_tareas()
    total = len(tareas)
    pendientes = sum(1 for t in tareas if t["estado"] == "pendiente")
    finalizadas = sum(1 for t in tareas if t["estado"] == "finalizada")
    alta_prioridad = sum(1 for t in tareas if t["prioridad"] == "alta")
    
    return {
        "total_tareas": total,
        "tareas_pendientes": pendientes,
        "tareas_finalizadas": finalizadas,
        "tareas_alta_prioridad": alta_prioridad
    }

@app.get("/tasks/{task_id}", response_model=Tarea)
def consultar_tarea(task_id: str):
    tareas = read_tareas()
    for t in tareas:
        if t["id"] == task_id:
            return t
    raise HTTPException(status_code=404, detail="Tarea no encontrada")

@app.post("/tasks", status_code=201, response_model=Tarea)
def crear_tarea(tarea: TareaBase):
    tareas = read_tareas()
    nueva_tarea = tarea.dict()
    nueva_tarea["id"] = str(uuid.uuid4()) # ID automático
    nueva_tarea["fecha_entrega"] = str(nueva_tarea["fecha_entrega"]) # Formatear fecha
    
    tareas.append(nueva_tarea)
    write_tareas(tareas)
    return nueva_tarea

@app.put("/tasks/{task_id}", response_model=Tarea)
def actualizar_tarea(task_id: str, tarea_update: TareaBase):
    tareas = read_tareas()
    for i, t in enumerate(tareas):
        if t["id"] == task_id:
            updated = tarea_update.dict()
            updated["id"] = task_id
            updated["fecha_entrega"] = str(updated["fecha_entrega"])
            
            tareas[i] = updated
            write_tareas(tareas)
            return updated
    raise HTTPException(status_code=404, detail="Tarea no encontrada")

@app.delete("/tasks/{task_id}", status_code=204)
def eliminar_tarea(task_id: str):
    tareas = read_tareas()
    for i, t in enumerate(tareas):
        if t["id"] == task_id:
            tareas.pop(i)
            write_tareas(tareas)
            return
    raise HTTPException(status_code=404, detail="Tarea no encontrada")