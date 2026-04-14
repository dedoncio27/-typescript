/**
 * Calculates the arithmetic mean of an array of numbers.
 * @param datos Array of numbers
 * @returns The mean or null if the array is empty
 */
export function calcularMedia(datos: number[]): number | null {
  if (datos.length === 0) return null;
  const suma = datos.reduce((acc, curr) => acc + curr, 0);
  return suma / datos.length;
}

/**
 * Calculates the median of an array of numbers.
 * @param datos Array of numbers
 * @returns The median or null if the array is empty
 */
export function calcularMediana(datos: number[]): number | null {
  if (datos.length === 0) return null;
  const ordenados = [...datos].sort((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);

  if (ordenados.length % 2 === 0) {
    return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
  }
  return ordenados[mitad];
}

/**
 * Filters values that are greater than a given threshold.
 * @param datos Array of numbers
 * @param limite Threshold value
 * @returns Array of numbers within the limit
 */
export function filtrarAtipicos(datos: number[], limite: number): number[] {
  return datos.filter(dato => Math.abs(dato) <= limite);
}
