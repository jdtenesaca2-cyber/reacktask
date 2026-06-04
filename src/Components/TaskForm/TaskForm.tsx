import { useState } from "react";
import "./TaskForm.css";

interface TaskFormProps {
  addTask: (title: string, priority: string) => void;
}

function TaskForm({ addTask }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Alta");

  // onSubmit: se ejecuta al enviar el formulario
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;
    addTask(title.trim(), priority);
    setTitle("");
    setPriority("Alta");
  };

  // onChange: se ejecuta al escribir en el input
  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  // onChange: se ejecuta al cambiar la prioridad
  const handlePriorityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setPriority(event.target.value);
  };

  // onClick: se ejecuta al hacer click en el botón
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Botón clickeado", event.currentTarget.textContent);
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Nombre de la tarea"
        value={title}
        onChange={handleTitleChange}
        required
      />
      <select value={priority} onChange={handlePriorityChange}>
        <option value="Alta">Alta</option>
        <option value="Media">Media</option>
        <option value="Baja">Baja</option>
      </select>
      <button type="submit" onClick={handleClick}>
        Agregar tarea
      </button>
    </form>
  );
}

export default TaskForm;
