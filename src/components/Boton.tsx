 type VarianteBoton = 'primario' | 'peligro';
 interface BotonProps{
    titulo: string;
    variante?: VarianteBoton;
    deshabilitado?: boolean;
    onAlHacerClic?: ()=> void;
}
export function Boton({titulo,variante='primario', deshabilitado=false,onAlHacerClic}:BotonProps){
    const estilosVariante: Record<VarianteBoton, string> = {
       primario: 'bg-slate-900 hover:bg-slate-700 text-white',
       peligro: 'bg-rose-600 hover:bg-rose-500 text-white',
    };
    const clasesBase = [
        'px-5 py-2.5 rounded-lg font-medium transition cursor-pointer',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        estilosVariante[variante],
        ].join(' ');

    return (
        <button type="button" onClick={onAlHacerClic} disabled={deshabilitado} className={clasesBase}>{titulo}</button>
    );
}