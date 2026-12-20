import { useState } from "react";

interface Tecnologia {
  readonly id: number;
  nombre: string;
}

const TECNOLOGIAS: Tecnologia[] = [
  { id: 1, nombre: 'JavaScript' },
  { id: 2, nombre: 'TypeScript' },
  { id: 3, nombre: 'React' },
  { id: 4, nombre: 'Tailwind CSS' },
  { id: 5, nombre: 'Node.js' },
];
 const claseInput=[
        'flex-1 px-4 py-2 rounded-lg border border-slate-300 w-full',
        'focus:outline-none focus:border-indigo-500',
    ].join(' ');

export function Buscador(){

    const [busqueda,setBusqueda] = useState<string>('');
     const resultadosFiltrados = TECNOLOGIAS.filter((tec) =>
       tec.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
    );

    return (
    <div className="space-y-6">
       
         <input
           className={claseInput}
           type="search"
           value={busqueda}
           onChange={(e) => setBusqueda(e.target.value)}
           placeholder="Buscador..."
         />
       
         {resultadosFiltrados.length === 0 ? (
            <p className="text-center text-slate-500 py-4">No hay coincidencia en la busqueda</p>
         ):(
            <ul className="space-y-2">
               {resultadosFiltrados.map((elem) =>(
                <li key={elem.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200"> 
                 <span className="text-slate-800">{elem.nombre}</span>
                </li>
               ))} 
            </ul>
         )}
         
       
    </div> 
    );  
}