import type { Vehicle } from "../../models/Vehicle";
import type { WorkshopSettings } from "../../models/WorkshopSettings";

export interface PlanningResult {
  horasTotales: number;

  fechaInicioChapa: Date;
  fechaInicioPreparacion: Date;
  fechaCabina: Date;
  fechaMontaje: Date;
  fechaEntregaPrevista: Date;

  // Planificación semanal
  planningDay: number;
  paintDay: number;

  estado: "PLANIFICADO";
}

/**
 * Comprueba si dos fechas pertenecen al mismo día.
 */
function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * Convierte el día de la semana a índice:
 * Lunes = 0 ... Viernes = 4
 */
function getWeekDayIndex(date: Date): number {
  const day = date.getDay();

  switch (day) {
    case 1:
      return 0;
    case 2:
      return 1;
    case 3:
      return 2;
    case 4:
      return 3;
    case 5:
      return 4;
    default:
      return 0;
  }
}

/**
 * Horas ya ocupadas de pintura en una fecha.
 */
function getOccupiedPaintHours(
  date: Date,
  vehicles: Vehicle[]
): number {
  let occupied = 0;

  for (const vehicle of vehicles) {
    if (!vehicle.fechaCabina) continue;

    if (isSameDay(vehicle.fechaCabina, date)) {
      occupied += vehicle.horasPintura;
    }
  }

  return occupied;
}

/**
 * Busca el primer día con hueco de pintura.
 */
function findFirstCabinDay(
  startDate: Date,
  paintHours: number,
  settings: WorkshopSettings,
  vehicles: Vehicle[]
): Date {
  const date = new Date(startDate);

  while (true) {
    const occupied = getOccupiedPaintHours(date, vehicles);

    const free = settings.paintHoursPerDay - occupied;

    if (free >= paintHours) {
      return new Date(date);
    }

    date.setDate(date.getDate() + 1);
  }
}

/**
 * Calcula las fechas de producción.
 */
function calculateDates(cabinDate: Date) {
  const fechaCabina = new Date(cabinDate);

  const fechaPreparacion = new Date(cabinDate);
  fechaPreparacion.setDate(fechaPreparacion.getDate() - 1);

  const fechaChapa = new Date(cabinDate);
  fechaChapa.setDate(fechaChapa.getDate() - 2);

  const fechaMontaje = new Date(cabinDate);
  fechaMontaje.setDate(fechaMontaje.getDate() + 1);

  const fechaEntrega = new Date(cabinDate);
  fechaEntrega.setDate(fechaEntrega.getDate() + 2);

  return {
    fechaInicioChapa: fechaChapa,
    fechaInicioPreparacion: fechaPreparacion,
    fechaCabina,
    fechaMontaje,
    fechaEntregaPrevista: fechaEntrega,
  };
}

/**
 * Motor principal FM Consulting.
 */
export function planVehicle(
  vehicle: Vehicle,
  settings: WorkshopSettings,
  vehicles: Vehicle[]
): PlanningResult {
  const horasTotales =
    vehicle.horasChapa +
    vehicle.horasPreparacion +
    vehicle.horasPintura +
    vehicle.horasMontaje;

  const cabinDate = findFirstCabinDay(
    vehicle.fechaEntrada,
    vehicle.horasPintura,
    settings,
    vehicles
  );

  const fechas = calculateDates(cabinDate);

  const planningDay = getWeekDayIndex(fechas.fechaInicioChapa);
  const paintDay = getWeekDayIndex(fechas.fechaCabina);

  return {
    horasTotales,

    ...fechas,

    planningDay,
    paintDay,

    estado: "PLANIFICADO",
  };
}