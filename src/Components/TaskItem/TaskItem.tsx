import type { Task } from "../../types/Task";
import "./TaskItem.css";

interface TaskItemProps {
  task: Task;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

const priorityColor: Record<string, string> = {
  Alta: "#ef4444",
  Media: "#f59e0b",
  Baja: "#22c55e",
};

function TaskItem({ task, toggleTask, deleteTask }: TaskItemProps) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-info">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        <span className="task-title">{task.title}</span>
        <span
          className="task-priority"
          style={{ backgroundColor: priorityColor[task.priority] }}
        >
          {task.priority}
        </span>
      </div>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        ✕
      </button>
    </div>
  );
}

export default TaskItem;
