import type { Vehicle } from "../../models/Vehicle";
import type { Operator } from "../../models/Operator";

/* ============================================================
   CARGA GENERAL DEL TALLER
============================================================ */

export interface WorkshopLoad {
  availableHours: number;
  plannedHours: number;
  freeHours: number;
  workload: number;

  pendingParts: number;
  availableParts: number;
}

/* ============================================================
   DISPONIBILIDAD DE RECAMBIOS
============================================================ */

export interface PartsAvailability {
  total: number;
  disponibles: number;
  pendientes: number;
  pedidos: number;
}

/* ============================================================
   PLANIFICACIÓN DIARIA
============================================================ */

export interface DayPlanning {
  date: string;
  availableHours: number;
  plannedHours: number;
  vehicles: Vehicle[];
}

/* ============================================================
   CARGA GLOBAL DEL TALLER
============================================================ */

export function calculateWorkshopLoad(
  vehicles: Vehicle[],
  operators: Operator[]
): WorkshopLoad {

  const availableHours = operators
    .filter(o => o.active)
    .reduce((t, o) => t + o.dailyHours, 0);

  const plannedHours = vehicles.reduce(
    (t, v) => t + v.horasTotales,
    0
  );

  const freeHours = Math.max(0, availableHours - plannedHours);

  const workload =
    availableHours === 0
      ? 0
      : Math.round((plannedHours / availableHours) * 100);

  const pendingParts = vehicles.filter(
    v => v.estadoRecambio !== "DISPONIBLE"
  ).length;

  const availableParts = vehicles.filter(
    v => v.estadoRecambio === "DISPONIBLE"
  ).length;

  return {
    availableHours,
    plannedHours,
    freeHours,
    workload,
    pendingParts,
    availableParts
  };
}

/* ============================================================
   DISPONIBILIDAD DE RECAMBIOS
============================================================ */

export function calculatePartsAvailability(
  vehicles: Vehicle[]
): PartsAvailability {

  return {

    total: vehicles.length,

    disponibles: vehicles.filter(
      v => v.estadoRecambio === "DISPONIBLE"
    ).length,

    pendientes: vehicles.filter(
      v => v.estadoRecambio === "PENDIENTE"
    ).length,

    pedidos: vehicles.filter(
      v => v.estadoRecambio === "PEDIDO"
    ).length

  };

}

/* ============================================================
   MOTOR FM V1
============================================================ */

export function planVehicle(
  vehicle: Vehicle,
  week: DayPlanning[]
): DayPlanning[] {

  // Si no hay recambio disponible no se planifica
  if (
    vehicle.estadoRecambio !== "DISPONIBLE" &&
    vehicle.estadoRecambio !== "NO_NECESARIO"
  ) {
    return week;
  }

  const hours = vehicle.horasTotales;

  // Buscar el primer día con capacidad suficiente
  for (const day of week) {

    const free =
      day.availableHours - day.plannedHours;

    if (free < hours) {
      continue;
    }

    // Planificación FM
    vehicle.fechaCabina = new Date(day.date);

    const inicioPreparacion = new Date(day.date);
    inicioPreparacion.setDate(inicioPreparacion.getDate() - 1);

    const inicioChapa = new Date(day.date);
    inicioChapa.setDate(inicioChapa.getDate() - 2);

    const montaje = new Date(day.date);
    montaje.setDate(montaje.getDate() + 1);

    const entrega = new Date(day.date);
    entrega.setDate(entrega.getDate() + 2);

    vehicle.fechaInicioPreparacion = inicioPreparacion;
    vehicle.fechaInicioChapa = inicioChapa;
    vehicle.fechaMontaje = montaje;
    vehicle.fechaEntregaPrevista = entrega;

    day.plannedHours += hours;
    day.vehicles.push(vehicle);

    return week;
  }

  // Si no existe hueco esta semana no se planifica
  return week;
}

/* ============================================================
   CARGA DE TRABAJO SEMANAL
============================================================ */

export function calculateWeekLoad(
  week: DayPlanning[]
) {

  return week.map(day => ({

    date: day.date,

    availableHours: day.availableHours,

    plannedHours: day.plannedHours,

    freeHours:
      day.availableHours - day.plannedHours,

    occupation:
      Math.round(
        (day.plannedHours / day.availableHours) * 100
      ),

    vehicles:
      day.vehicles.length

  }));

}