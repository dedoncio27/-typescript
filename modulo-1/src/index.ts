import { calcularMedia, calcularMediana, filtrarAtipicos } from './math-utils.js';

const datosPrueba = [10, 20, 30, 40, 50, 1000]; // 1000 es un atípico evidente
const limiteSuperior = 100;

console.log("--- Módulo 1: Análisis Estadístico ---");
console.log(`Datos originales: ${datosPrueba}`);

const media = calcularMedia(datosPrueba);
const mediana = calcularMediana(datosPrueba);
const filtrados = filtrarAtipicos(datosPrueba, limiteSuperior);

console.log(`Media: ${media}`);
console.log(`Mediana: ${mediana}`);
console.log(`Datos sin atípicos (límite ${limiteSuperior}): ${filtrados}`);

// Prueba de caso límite: Array vacío
const vacio: number[] = [];
console.log("\nPrueba con array vacío:");
console.log(`Media: ${calcularMedia(vacio)}`);
console.log(`Mediana: ${calcularMediana(vacio)}`);
