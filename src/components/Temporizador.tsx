import { useEffect, useState } from 'react';

function formatearTiempo(segundosTotales: number): string {
  const hora = Math.floor(segundosTotales / 3600);
  const minuto = Math.floor((segundosTotales % 3600) / 60);
  const segundo = segundosTotales % 60;

  const horaFormateada = String(hora).padStart(2, '0');
  const minutoFormateado = String(minuto).padStart(2, '0');
  const segundoFormateado = String(segundo).padStart(2, '0');

  return `${horaFormateada}:${minutoFormateado}:${segundoFormateado}`;
}

const CLASE_BOTON_BASE = [
  'px-5 py-2.5 rounded-lg font-medium text-sm transition cursor-pointer',
  'disabled:opacity-40 disabled:cursor-not-allowed',
].join(' ');

export function Temporizador() {
  const [segundos, setSegundos] = useState<number>(0);
  const [activo, setActivo] = useState<boolean>(false);

  useEffect(() => {
    if (!activo) return;

    const id = window.setInterval(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);

    return () => {
      window.clearInterval(id);
    };
  }, [activo]);

  const manejarReiniciar = (): void => {
    setActivo(false);
    setSegundos(0);
  };

  const tiempoFormateado = formatearTiempo(segundos);

  return (
    <div className="space-y-6">
      {/* Pantalla digital del temporizador */}
      <div className="flex flex-col items-center justify-center p-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-inner">
        <span className="text-xs uppercase tracking-widest text-slate-400 mb-2 font-semibold">
          {activo ? 'En marcha' : segundos > 0 ? 'Pausado' : 'Listo'}
        </span>
        <time
          id="pantalla-tiempo"
          role="timer"
          aria-live="off"
          className="font-mono tabular-nums text-4xl sm:text-5xl font-bold text-white tracking-wider"
        >
          {tiempoFormateado}
        </time>
      </div>

      {/* Controles */}
      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setActivo(true)}
          disabled={activo}
          className={`${CLASE_BOTON_BASE} bg-emerald-600 hover:bg-emerald-500 text-white`}
        >
          Iniciar
        </button>

        <button
          type="button"
          onClick={() => setActivo(false)}
          disabled={!activo}
          className={`${CLASE_BOTON_BASE} bg-amber-500 hover:bg-amber-400 text-slate-950`}
        >
          Pausar
        </button>

        <button
          type="button"
          onClick={manejarReiniciar}
          disabled={segundos === 0 && !activo}
          className={`${CLASE_BOTON_BASE} bg-slate-200 hover:bg-slate-300 text-slate-800`}
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
}
