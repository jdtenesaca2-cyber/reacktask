import { useState, useEffect } from "react";
import type { Task } from "../../types/Task";
import TaskList from "../../Components/TaskList/TaskList";
import TaskForm from "../../Components/TaskForm/TaskForm";
import "./Tasks.css";

const API = "http://localhost:3000/task";

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar tareas desde el backend
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch(() => {
        setError("No se pudo conectar con el backend. ¿Está corriendo NestJS?");
        setLoading(false);
      });
  }, []);

  // Crear tarea
  const addTask = async (title: string, priority: string) => {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, priority }),
    });
    const newTask = await res.json();
    setTasks((prev) => [...prev, newTask]);
  };

  // Marcar como completada (PATCH)
  const toggleTask = async (id: number) => {
    const task = tasks.find((t) => t.id === id)!;
    const res = await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed }),
    });
    const updated = await res.json();
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  // Eliminar tarea (DELETE)
  const deleteTask = async (id: number) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const completed = tasks.filter((t) => t.completed).length;

  return (
    <div className="tasks-page">
      <h1 className="tasks-title">Mis Tareas</h1>

      {tasks.length > 0 && (
        <p className="tasks-counter">
          {completed} / {tasks.length} completadas
        </p>
      )}

      {error && <p className="tasks-error">⚠️ {error}</p>}

      <TaskForm addTask={addTask} />

      {loading ? (
        <p className="tasks-loading">Cargando tareas...</p>
      ) : (
        <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
      )}
    </div>
  );
}

export default Tasks;
