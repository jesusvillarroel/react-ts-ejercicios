import type { ReactNode } from "react";
import { Link } from "react-router-dom";
 interface MarcoEjercicioProps{
    numero: number;
    titulo: string;
    descripcion:string;
    children: ReactNode;
 }
 export function MarcoEjercicio({numero,titulo,descripcion,children}:MarcoEjercicioProps){
    return(
        
        <section className="bg-white rounded-2xl shadow-md p-6 border border-slate-200 max-w-xl mx-auto">
            <Link to="/" className="text-sm font-medium text-indigo-600 hover:underline mb-4 inline-block">
            ← Volver al Inicio
           </Link>

            <span className="p-2">Ejercicio #{numero} </span>
            <h2>{titulo}</h2>
            <p>{descripcion}</p>
            <div>
                {children}
            </div>
        </section>
    );
 }