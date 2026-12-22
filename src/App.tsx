import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { MarcoEjercicio } from './layout/MarcoEjercicio';
import { Ejercicio1Fondo } from './components/Ejercicio1Fondo';
import { Contador } from './components/Contador';
import { Lista } from './components/Lista';
import { Buscador } from './components/Buscador';
import { Calculadora } from './components/Calculadora';
import { Temporizador } from './components/Temporizador';
import { Generador } from './components/Generador';
import { ContadorPalabras } from './components/ContadorPalabras';
import { ListaTareas } from './components/ListaTareas';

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
            numero={4}
            titulo='Buscador en tiempo Real'
            descripcion='Realiza busqueda en tiempo real si recargar la pagina'>
              <Buscador/>

            </MarcoEjercicio>
          }
        />
        <Route
          path='/ejercicio-5'
          element={
            <MarcoEjercicio
            numero={5}
            titulo='Calculadora'
            descripcion='Calculadora Basica que realiza 4 operaciones , solo permite numeros'>
              <Calculadora/>

            </MarcoEjercicio>
          }
        />
        <Route
          path='/ejercicio-6'
          element={
            <MarcoEjercicio
            numero={6}
            titulo='Temporizador'
            descripcion='Crea una página con un temporizador que comience en 00:00:00. Incluye tres botones: “Iniciar”, “Pausar”
             y “Reiniciar”'>
              <Temporizador/>

            </MarcoEjercicio>
          }
        />
        <Route
          path='/ejercicio-7'
          element={
            <MarcoEjercicio
            numero={7}
            titulo='Generador Password'
            descripcion='Crea una página con un campo de entrada para especificar la longitud de una contraseña y un botón que diga “Generar contraseña”'>
              <Generador/>

            </MarcoEjercicio>
          }
        />
        <Route
          path='/ejercicio-8'
          element={
            <MarcoEjercicio
            numero={8}
            titulo='Contador de palabras y caracteres'
            descripcion='Crea una página con un campo de texto donde el usuario pueda escribir un párrafo.'
            >
            <ContadorPalabras/>
            </MarcoEjercicio>
          }
        />
        <Route
          path='/ejercicio-9'
          element={
            <MarcoEjercicio
            numero={9}
            titulo='Lista de Tareas usando persistencia'
            descripcion='Crea una página con un campo de texto y un boton para agregar tarea,se podra alternar completada y eliminar.'
            >
             <ListaTareas/>
            </MarcoEjercicio>
          }
        />
      </Routes>
      
      
    </main>
  );
}

export default App;
