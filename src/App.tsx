import { MarcoEjercicio } from './layout/MarcoEjercicio.tsx';
import { Ejercicio1Fondo } from './components/Ejercicio1Fondo.tsx';
import { Contador } from './components/Contador.tsx';

export function App() {
  return (
    <main className="min-h-screen bg-slate-100 py-10 px-4 space-y-8" >
      <h1 className="text-3xl font-bold text-center text-slate-900 mb-8">
        9 Ejercicios con React + TypeScript + Tailwind
      </h1>

      <MarcoEjercicio
        numero={1}
        titulo="Cambiar Color de Fondo"
        descripcion="Genera un color hexadecimal aleatorio y actualiza el estado local con useState."
      >
        <Ejercicio1Fondo />
      </MarcoEjercicio>
      <MarcoEjercicio titulo='Contador Clics' numero={2} 
      descripcion='Muestra un contador por cada clis que se pinche'>
        <Contador/>

      </MarcoEjercicio>
    </main>
  );
}

export default App;
