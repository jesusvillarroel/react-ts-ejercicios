import { useState } from "react";
import { Boton } from "./Boton";

export function Contador(){
    const [clics,setClics]= useState<number>(0);
    const incrementar = ():void =>{setClics((prev)=>prev +1);};
    const reiniciar = ():void =>{setClics(0);};
    const estiloDiv =[
         'flex flex-col items-center gap-6',
         'bg-slate-50 rounded-xl border border-slate-200',
         'p-6'
    ].join(' ');
    return(
        <div className={estiloDiv}>
            <span className="text-5xl font-extrabold text-slate-900">{clics}</span>
            <div className="flex gap-3">
                <Boton
                titulo= 'Incrementar'
                onAlHacerClic={incrementar}
                />
                <Boton
                titulo= 'Reiniciar'
                variante= 'peligro'
                deshabilitado={clics ===0}
                onAlHacerClic={reiniciar}
                />
            </div>
        </div>
    );

}