export type ResultadoGenerador =
  | { ok: true; contrasena: string }
  | { ok: false; error: string };
const MINUSCULAS = 'abcdefghijklmnopqrstuvwxyz';
const MAYUSCULAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMEROS = '0123456789';
const SIMBOLOS = '!@#$%^&*()_+-=[]{}|;:,.<>?';
const caracteres = MINUSCULAS + MAYUSCULAS + NUMEROS + SIMBOLOS;

 export function generarContrasena(valorTexto: string): ResultadoGenerador {
  if (valorTexto.trim() === '') {
    return { ok: false, error: 'Campo obligatorio.' };
  }

  const longitud = Number(valorTexto);

  if (Number.isNaN(longitud) || !Number.isInteger(longitud) || longitud < 4 || longitud > 64) {
    return { ok: false, error: 'La longitud debe ser un entero entre 4 y 64.' };
  }
    
  // Generación criptográficamente segura
  const valoresAleatorios = new Uint32Array(longitud);
  window.crypto.getRandomValues(valoresAleatorios);

  let contrasena = '';
  for (let i = 0; i < longitud; i++) {
    const indiceSeguro = valoresAleatorios[i] % caracteres.length;
    contrasena += caracteres[indiceSeguro];
  }

  return { ok: true, contrasena };
}
