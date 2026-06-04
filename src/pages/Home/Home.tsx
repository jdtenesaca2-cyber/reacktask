import { Link } from 'react-router-dom';
import './Home.css';

export function Home() {
  return (
    <main className="home">
      <div className="home-content">
        <h1 className="home-title">Sistema de Tareas</h1>
        <p className="home-subtitle">
          Organiza, prioriza y completa tus tareas de manera sencilla
        </p>
        <Link to="/tasks">
          <button className="home-btn">Ver mis tareas →</button>
        </Link>
      </div>
    </main>
  );
}
