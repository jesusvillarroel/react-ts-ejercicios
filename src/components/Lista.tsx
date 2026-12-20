import { useState } from "react";
interface ItemLista{
    readonly id: number;
    texto: string;
}
 const claseInput=[
        'flex-1 px-4 py-2 rounded-lg border border-slate-300',
        'focus:outline-none focus:border-indigo-500',
    ].join(' ');
export function Lista(){
     const [items,setItems]= useState<ItemLista[]>([]);
     const [textoInput,setTextoInput]= useState<string>('');

     const manejarAgregar = (e: React.SubmitEvent<HTMLFormElement>): void => {
      e.preventDefault(); // Evita recarga
      const textoLimpio = textoInput.trim();
      if (!textoLimpio) return;

      const nuevoItem: ItemLista = { id: Date.now(), texto: textoLimpio };
      setItems((prev) => [...prev, nuevoItem]);
      setTextoInput(''); // Limpia el input al instante
    };
    const eliminarItem = (id: number): void => {
     setItems((prev) => prev.filter((item) => item.id !== id));
    };
   
  return (
  <div className="space-y-6">
    <form onSubmit={manejarAgregar} className="flex gap-2">
      <input
        className={claseInput}
        type="text"
        value={textoInput}
        onChange={(e) => setTextoInput(e.target.value)}
        placeholder="Escribe una tarea..."
      />
      <button
        type="submit"
        className="bg-slate-900 hover:bg-slate-700 text-white px-5 py-2 rounded-lg font-medium transition cursor-pointer"
      >
        Agregar
      </button>
    </form>

    {items.length === 0 ? (
      <p className="text-center text-slate-500 py-4">No hay elementos en la lista</p>
    ) : (
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200"
          >
            <span className="text-slate-800">{item.texto}</span>
            <button
              type="button"
              onClick={() => eliminarItem(item.id)}
              className="text-rose-600 hover:text-rose-800 font-medium text-sm cursor-pointer"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    )}
  </div>
);




}