export type EstadoRecambio =
  | "NO_NECESARIO"
  | "PENDIENTE"
  | "PEDIDO"
  | "DISPONIBLE";

export type EstadoVehiculo =
  | "PENDIENTE"
  | "PLANIFICADO"
  | "PRODUCCION"
  | "FINALIZADO";

export type PlanningTaskType =
  | "CHAPA"
  | "PREPARACION"
  | "PINTURA"
  | "MONTAJE";

export interface PlanningTask {
  date: Date;
  type: PlanningTaskType;
  hours: number;
}

export interface Vehicle {
  // ==========================
  // Identificación
  // ==========================

  id: string;

  // ==========================
  // Datos generales
  // ==========================

  matricula: string;
  marca: string;
  modelo: string;
  cliente: string;
  compania: string;

  // ==========================
  // Fechas
  // ==========================

  fechaEntrada: Date;
  fechaCompromiso?: Date;

  // ==========================
  // Horas de producción
  // ==========================

  horasChapa: number;
  horasPreparacion: number;
  horasPintura: number;
  horasMontaje: number;
  horasTotales: number;

  // ==========================
  // Planificación (resumen)
  // ==========================

  fechaInicioChapa?: Date;
  fechaInicioPreparacion?: Date;
  fechaCabina?: Date;
  fechaMontaje?: Date;
  fechaEntregaPrevista?: Date;

  planningDay?: number;
  paintDay?: number;

  // ==========================
  // Planificación detallada
  // ==========================

  planning?: PlanningTask[];

  // ==========================
  // Recambios
  // ==========================

  estadoRecambio: EstadoRecambio;

  // ==========================
  // Estado del vehículo
  // ==========================

  estado: EstadoVehiculo;

  // ==========================
  // Otros
  // ==========================

  observaciones?: string;
  prioridad?: number;
}