import { Estudiante, EstadoMatricula, RespuestaAPI } from './domain/types/index.js';
import { obtenerRecurso } from './services/api-client.js';

/**
 * Generates a descriptive report based on the enrollment status.
 * Uses Discriminated Unions for type safety.
 * @param matricula The enrollment state
 * @returns Descriptive string
 */
function generarReporte(matricula: EstadoMatricula): string {
  switch (matricula.estado) {
    case "ACTIVA":
      return `Matrícula Activa: El estudiante está cursando ${matricula.asignaturas.length} asignaturas.`;
    case "SUSPENDIDA":
      return `Matrícula Suspendida: Motivo - ${matricula.motivo}.`;
    case "FINALIZADA":
      return `Matrícula Finalizada: Nota media obtenida de ${matricula.notaMedia}.`;
  }
}

// Demo setup
async function bootstrap() {
  console.log("--- Módulo 2: Arquitectura y Modelado ---");

  // 1. Simulación de carga de datos genérica
  const respuesta: RespuestaAPI<Estudiante> = await obtenerRecurso<Estudiante>("/alumnos/usr-123");
  
  if (respuesta.exito) {
    console.log("Datos del estudiante cargados correctamente.");
  }

  // 2. Prueba de Uniones Discriminadas
  const estados: EstadoMatricula[] = [
    { estado: "ACTIVA", asignaturas: ["Matemáticas", "Programación"] },
    { estado: "SUSPENDIDA", motivo: "Falta de pago" },
    { estado: "FINALIZADA", notaMedia: 8.5 }
  ];

  estados.forEach(e => {
    console.log(generarReporte(e));
  });
}

bootstrap();
