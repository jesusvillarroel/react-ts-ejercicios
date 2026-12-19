import type { ReactNode } from "react";
 interface MarcoEjercicioProps{
    numero: number;
    titulo: string;
    descripcion:string;
    children: ReactNode;
 }
 export function MarcoEjercicio({numero,titulo,descripcion,children}:MarcoEjercicioProps){
    return(
        <section className="bg-white rounded-2xl shadow-md p-6 border border-slate-200 max-w-xl mx-auto">
            <span>Ejercicio #{numero}</span>
            <h2>{titulo}</h2>
            <p>{descripcion}</p>
            <div>
                {children}
            </div>
        </section>
    );
 }