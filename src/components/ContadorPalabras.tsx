import { useState } from 'react';
import { contarCaracteres, contarPalabras } from '../utils/contadorTexto';

const CLASE_TEXTAREA = [
  'w-full p-4 rounded-xl border border-slate-300 bg-white text-slate-800 resize-y',
  'focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition',
].join(' ');

export function ContadorPalabras() {
  const [texto, setTexto] = useState<string>('');

  // Estado derivado calculado al vuelo
  const totalPalabras = contarPalabras(texto);
  const totalCaracteres = contarCaracteres(texto);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="texto-entrada" className="block text-sm font-medium text-slate-700">
            Escribe o pega aquí tu texto
          </label>
          <button
            type="button"
            onClick={() => setTexto('')}
            disabled={texto.length === 0}
            className="text-xs font-medium text-slate-500 hover:text-rose-600 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
          >
            Limpiar texto
          </button>
        </div>

        <textarea
          name="texto-entrada"
          id="texto-entrada"
          rows={5}
          placeholder="Empieza a escribir para contar palabras y caracteres en tiempo real..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          className={CLASE_TEXTAREA}
        />
      </div>

      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
          <span className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">
            Palabras
          </span>
          <output
            id="contador-palabras"
            aria-live="polite"
            htmlFor="texto-entrada"
            className="text-3xl font-bold text-slate-900 tabular-nums"
          >
            {totalPalabras}
          </output>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
          <span className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">
            Caracteres (sin espacios)
          </span>
          <output
            id="contador-caracteres"
            aria-live="polite"
            htmlFor="texto-entrada"
            className="text-3xl font-bold text-indigo-600 tabular-nums"
          >
            {totalCaracteres}
          </output>
        </div>
      </div>
    </div>
  );
}
