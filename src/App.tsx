import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { MarcoEjercicio } from './layout/MarcoEjercicio';
import { Ejercicio1Fondo } from './components/Ejercicio1Fondo';
import { Contador } from './components/Contador';
import { Lista } from './components/Lista';
import { Buscador } from './components/Buscador';

export function App() {
  return (
    <main className="min-h-screen bg-slate-100 py-10 px-4">
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/ejercicio-1"
          element={
            <MarcoEjercicio
              numero={1}
              titulo="Cambiar Color de Fondo"
              descripcion="Genera un color hexadecimal aleatorio y actualiza el estado local con useState."
            >
              <Ejercicio1Fondo />
            </MarcoEjercicio>
          }
        />

        <Route
          path="/ejercicio-2"
          element={
            <MarcoEjercicio
              numero={2}
              titulo="Contador de Clics"
              descripcion="Incrementa y reinicia un contador usando useState y botones reutilizables."
            >
              <Contador />
            </MarcoEjercicio>
          }
        />
        <Route
          path="/ejercicio-3"
          element={
            <MarcoEjercicio
              numero={3}
              titulo="Lista de Tareas"
              descripcion="Lista de tareas Dinamicas ."
            >
              <Lista/>
            </MarcoEjercicio>
          }
        />
        <Route
          path='/ejercicio-4'
          element={
            <MarcoEjercicio
            numero={3}
            titulo='Buscador en tiempo Real'
            descripcion='Realiza busqueda en tiempo real si recargar la pagina'>
              <Buscador/>

            </MarcoEjercicio>
          }
        />
      </Routes>
      
      
    </main>
  );
}

export default App;
