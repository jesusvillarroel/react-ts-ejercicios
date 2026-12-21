import { useState } from 'react';
import { generarContrasena, type ResultadoGenerador } from '../utils/GeneradorPassword';

const CLASE_INPUT = [
  'flex-1 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800',
  'focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition',
].join(' ');

export function Generador() {
  const [longitud, setLongitud] = useState<string>('12');
  const [resultado, setResultado] = useState<ResultadoGenerador | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const manejarGenerar = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const resp = generarContrasena(longitud);
    setResultado(resp);
    setCopiado(false);
  };

  const manejarCopiar = async (texto: string): Promise<void> => {
    await navigator.clipboard.writeText(texto);
    setCopiado(true);
    window.setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={manejarGenerar} className="space-y-2">
        <label htmlFor="longitud-password" className="block text-sm font-medium text-slate-700">
          Longitud de la contraseña (mínimo 4 caracteres)
        </label>

        <div className="flex gap-2">
          <input
            id="longitud-password"
            type="number"
            value={longitud}
            onChange={(e) => setLongitud(e.target.value)}
            placeholder="Ej. 12"
            className={CLASE_INPUT}
          />
          <button
            type="submit"
            className="bg-slate-900 hover:bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium transition cursor-pointer shrink-0"
          >
            Generar contraseña
          </button>
        </div>
      </form>

      {/* Renderizado usando Unión Discriminada */}
      {resultado !== null && (
        resultado.ok ? (
          <div className="flex items-center justify-between gap-3 p-4 bg-slate-900 text-emerald-400 rounded-xl border border-slate-800">
            <code className="font-mono text-base sm:text-lg break-all select-all">
              {resultado.contrasena}
            </code>
            <button
              type="button"
              onClick={() => manejarCopiar(resultado.contrasena)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white transition cursor-pointer shrink-0"
            >
              {copiado ? '¡Copiado!' : 'Copiar'}
            </button>
          </div>
        ) : (
          <p role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">

           {resultado.error}
          </p>
        )
      )}
    </div>
  );
}
