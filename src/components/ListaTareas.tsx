import { useEffect, useState } from 'react';
import { type Tarea } from '../types/tarea';
import { guardarTareas, obtenerTareas } from '../utils/storage';

const CLASE_INPUT = [
  'flex-1 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800',
  'focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition',
].join(' ');

export function ListaTareas() {
  const [tareas, setTareas] = useState<Tarea[]>(obtenerTareas);
  const [textoInput, setTextoInput] = useState<string>('');

  useEffect(() => {
    guardarTareas(tareas);
  }, [tareas]);

  const agregarTarea = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const textoLimpio = textoInput.trim();
    if (!textoLimpio) return;

    const nuevoItem: Tarea = {
      id: Date.now(),
      texto: textoLimpio,
      completada: false,
    };
    setTareas((prev) => [...prev, nuevoItem]);
    setTextoInput('');
  };

  const eliminarTarea = (id: number): void => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  const alternarCompletada = (id: number): void => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  };

  const limpiarCompletadas = (): void => {
    setTareas((prev) => prev.filter((t) => !t.completada));
  };

  // Estado derivado para las métricas inferiores
  const totalPendientes = tareas.filter((t) => !t.completada).length;
  const hayCompletadas = tareas.some((t) => t.completada);

  return (
    <div className="space-y-6">
      <form onSubmit={agregarTarea} className="flex gap-2">
        <input
          className={CLASE_INPUT}
          type="text"
          value={textoInput}
          onChange={(e) => setTextoInput(e.target.value)}
          placeholder="Escribe una tarea..."
        />
        <button
          type="submit"
          className="bg-slate-900 hover:bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium transition cursor-pointer shrink-0"
        >
          Agregar Tarea
        </button>
      </form>

      {tareas.length === 0 ? (
        <p className="text-center text-slate-500 py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          No hay tareas guardadas. ¡Agrega la primera arriba!
        </p>
      ) : (
        <div className="space-y-4">
          <ul className="space-y-2">
            {tareas.map((t) => (
              <li
                key={t.id}
                className="flex items-center justify-between gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 transition"
              >
                <label className="flex items-center gap-3 flex-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={t.completada}
                    onChange={() => alternarCompletada(t.id)}
                    className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
                  />
                  <span
                    className={
                      t.completada
                        ? 'line-through text-slate-400 transition'
                        : 'text-slate-800 transition'
                    }
                  >
                    {t.texto}
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => eliminarTarea(t.id)}
                  className="text-rose-600 hover:text-rose-800 font-medium text-sm cursor-pointer shrink-0"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          {/* Barra de estado y limpieza */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs text-slate-500">
            <span>
              {totalPendientes} {totalPendientes === 1 ? 'tarea pendiente' : 'tareas pendientes'}
            </span>

            {hayCompletadas && (
              <button
                type="button"
                onClick={limpiarCompletadas}
                className="text-slate-600 hover:text-rose-600 font-medium underline cursor-pointer transition"
              >
                Limpiar completadas
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
