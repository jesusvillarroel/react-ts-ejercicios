import { useState } from "react";
import { Boton } from "./Boton";
function generarColorAleatorio():string {
   const color = '#' + Math.floor(Math.random() * 16777215).toString(16);
    // Nos aseguramos de que siempre tenga 6 caracteres rellenando con ceros a la izquierda si es necesario
    return color.padEnd(7, '0'); 
}
export function Ejercicio1Fondo(){
    const [color,setColor]= useState<string>('#f1f5f9');
    const manejarCambioColor = ():void =>{
        setColor(generarColorAleatorio());
    };
    return(
        <div style={{backgroundColor:color}} className="p-8 rounded-xl border border-slate-300 flex flex-col items-center gap-4 transition-colors duration-300">
           <p className="font-mono text-lg font-bold bg-white/80 px-4 py-1 rounded-md">{color}</p> 
           <Boton
            titulo= 'Cambiar Color'
            onAlHacerClic={manejarCambioColor}
           /> 

        </div>
    );
}
