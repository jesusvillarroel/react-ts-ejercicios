import { type Tarea } from "../types/tarea";
const STORAGE_KEY: string ='tareas_app_v1';
//verfificar si hay tareas guardadas
export function obtenerTareas():Tarea[]{
   const datos =localStorage.getItem(STORAGE_KEY);
    try{
       return datos !== null ? (JSON.parse(datos) as Tarea[]) : [];
        
    }catch{
        return [];
    }

}
//guardar la tarea por si se cierra por accidente o se recarga la pagina
export function guardarTareas(tareas:Tarea[]):void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}