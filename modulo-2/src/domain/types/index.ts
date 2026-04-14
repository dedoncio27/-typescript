export interface Asignatura {
  readonly id: string;
  nombre: string;
  creditos: number;
}

export interface Estudiante {
  readonly id: string;
  nombreCompleto: string;
  email: string;
  matriculado: boolean;
}

// Discriminante para la unión
export type TipoMatricula = "ACTIVA" | "SUSPENDIDA" | "FINALIZADA";

export interface MatriculaActiva {
  estado: "ACTIVA";
  asignaturas: string[];
}

export interface MatriculaSuspendida {
  estado: "SUSPENDIDA";
  motivo: string;
}

export interface MatriculaFinalizada {
  estado: "FINALIZADA";
  notaMedia: number;
}

// Unión Discriminada (Tagged Union)
export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

// Estructura genérica para respuestas de API
export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}
