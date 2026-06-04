import type { Task } from "../../types/Task";
import TaskItem from "../TaskItem/TaskItem";
import "./TaskList.css";

interface TaskListProps {
  tasks: Task[];
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

function TaskList({ tasks, toggleTask, deleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="empty-msg">No hay tareas todavía. ¡Agrega una!</p>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
