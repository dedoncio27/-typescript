import { RespuestaAPI } from '../domain/types/index.js';

/**
 * Simulates a network request to an API endpoint.
 * @param endpoint The resource URL
 * @returns A promise with the typed response
 */
export async function obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
  console.log(`[API] Solicitando recurso: ${endpoint}...`);

  // Simulamos un retraso de red
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulamos una respuesta exitosa genérica
      // En una implementación real, aquí haríamos el fetch()
      const simulacion: RespuestaAPI<any> = {
        codigoEstado: 200,
        exito: true,
        datos: {} as T // Esto es un placeholder, se llenaría con la data real
      };

      resolve(simulacion as RespuestaAPI<T>);
    }, 1000);
  });
}

// Ejemplo de uso con una entidad concreta
// const res = await obtenerRecurso<Estudiante>("/estudiantes/1");
