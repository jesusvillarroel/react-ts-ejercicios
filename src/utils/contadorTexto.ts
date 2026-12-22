export function contarPalabras(texto: string):number{
    const limpio=texto.trim();
    if(limpio ===''){
        return 0;
    }
     return limpio.split(/\s+/).length;
   
}
export function contarCaracteres(texto: string):number {
  const sinEspacios: string = texto.replace(/\s+/g, '');//elimina espacio y salto de lineas
  return sinEspacios.length;
}