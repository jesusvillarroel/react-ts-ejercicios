import { Link } from 'react-router-dom';

interface InfoEjercicio {
  numero: number;
  titulo: string;
  ruta: string;
}

const EJERCICIOS: InfoEjercicio[] = [
  { numero: 1, titulo: 'Cambiar Color de Fondo', ruta: '/ejercicio-1' },
  { numero: 2, titulo: 'Contador de Clics', ruta: '/ejercicio-2' },
  { numero: 3, titulo: 'Lista De Tarea', ruta: '/ejercicio-3' },
  { numero: 4, titulo: 'Busqueda en Tiempo Real', ruta: '/ejercicio-4' },
  { numero: 5, titulo: 'Calculadora basica', ruta: '/ejercicio-5' },
  { numero: 6, titulo: 'Temporizador', ruta: '/ejercicio-6' },
  { numero: 7, titulo: 'Generador de Password', ruta: '/ejercicio-7' },
  { numero: 8, titulo: 'Contador de palabras y caracteres', ruta: '/ejercicio-8' },
  { numero: 9, titulo: 'Lista de tareas (con persistencia)', ruta: '/ejercicio-9' },
];

export function Home() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-slate-900 mb-2">
        9 Ejercicios con React + TypeScript + Tailwind
      </h1>
      <p className="text-center text-slate-600 mb-8">
        Selecciona un ejercicio para probar su funcionamiento de forma independiente
      </p>

      {/* Grid de tarjetas clicables usando <Link> de React Router */}
      <nav className="grid gap-4 sm:grid-cols-2">
        {EJERCICIOS.map((ej) => (
          <Link
            key={ej.numero}
            to={ej.ruta}
            className="block p-5 bg-white rounded-xl shadow-sm border border-slate-200 hover:border-indigo-500 hover:shadow-md transition"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Ejercicio #{ej.numero}
            </span>
            <h2 className="text-lg font-bold text-slate-900 mt-1">
              {ej.titulo}
            </h2>
          </Link>
        ))}
      </nav>
    </div>
  );
}

