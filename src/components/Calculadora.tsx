import { useState } from 'react';

type Operador = '+' | '-' | '*' | '/';

interface BotonOperacion {
  readonly operador: Operador;
  readonly etiqueta: string;
}

const BOTONES_OPERACION: BotonOperacion[] = [
  { operador: '+', etiqueta: 'Sumar (+)' },
  { operador: '-', etiqueta: 'Restar (-)' },
  { operador: '*', etiqueta: 'Multiplicar (×)' },
  { operador: '/', etiqueta: 'Dividir (÷)' },
];

const CLASE_INPUT = [
  'w-full px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800',
  'focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition',
].join(' ');

function calcularOperacion(num1: string, num2: string, operacion: Operador): string | number {
  if (num1.trim() === '' || num2.trim() === '') {
    return 'Ambos campos son obligatorios.';
  }
  const a = Number(num1);
  const b = Number(num2);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return 'Debes escribir solo números.';
  }
  if (operacion === '/' && b === 0) {
    return 'No se puede dividir entre 0.';
  }

  switch (operacion) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return a / b;
    default:
      return 'Operación no válida.';
  }
}

export function Calculadora() {
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [resultado, setResultado] = useState<string | number | null>(null);

  const manejarCalculo = (operacion: Operador): void => {
    const resp = calcularOperacion(num1, num2, operacion);
    setResultado(resp);
  };

  const manejarLimpiar = (): void => {
    setNum1('');
    setNum2('');
    setResultado(null);
  };

  // Estado derivado para saber si el resultado actual es un mensaje de error
  const esError = typeof resultado === 'string';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="primerNumero" className="block text-sm font-medium text-slate-700">
            Primer número
          </label>
          <input
            id="primerNumero"
            className={CLASE_INPUT}
            type="number"
            step="any"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="Ej. 10.5"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="segundoNumero" className="block text-sm font-medium text-slate-700">
            Segundo número
          </label>
          <input
            id="segundoNumero"
            className={CLASE_INPUT}
            type="number"
            step="any"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="Ej. 2"
          />
        </div>
      </div>

      {/* Botones generados declarativamente desde el arreglo tipado */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {BOTONES_OPERACION.map(({ operador, etiqueta }) => (
          <button
            key={operador}
            type="button"
            onClick={() => manejarCalculo(operador)}
            className="bg-slate-900 hover:bg-indigo-600 text-white py-2.5 px-3 rounded-lg font-medium text-sm transition cursor-pointer"
          >
            {etiqueta}
          </button>
        ))}
      </div>

      {/* Renderizado condicional limpio: solo se monta cuando hay resultado */}
      {resultado !== null && (
        <div
          className={`flex items-center justify-between p-4 rounded-xl border ${
            esError
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-indigo-50 border-indigo-200 text-indigo-900'
          }`}
        >
          <div>
            <span className="block text-xs uppercase tracking-wider font-semibold opacity-75">
              {esError ? 'Aviso' : 'Resultado'}
            </span>
            <output aria-live="polite" className="text-xl font-bold">
              {resultado}
            </output>
          </div>

          <button
            type="button"
            onClick={manejarLimpiar}
            className="text-xs font-medium underline opacity-80 hover:opacity-100 cursor-pointer"
          >
            Limpiar
          </button>
        </div>
      )}
    </div>
  );
}
