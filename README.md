# ReactTasks

Aplicación de gestión de tareas construida con React + TypeScript + Vite.

## Tecnologías

- React 18 + TypeScript
- Vite (bundler)
- React Router DOM (navegación entre páginas)
- Ant Design (componentes UI)

## Páginas

- **Inicio (`/`)** — pantalla de bienvenida
- **Tareas (`/tasks`)** — agrega, completa y elimina tareas
- **Estadísticas (`/stats`)** — resumen de tareas (en desarrollo)

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

## Estructura del proyecto

```
src/
├── Components/
│   ├── Navbar/
│   ├── TaskForm/
│   ├── TaskItem/
│   └── TaskList/
├── pages/
│   ├── Home/
│   ├── Tasks/
│   └── Statistics/
├── types/
│   └── Task.ts
├── App.tsx
├── main.tsx
└── index.css
```
