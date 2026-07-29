export interface WorkshopSettings {
  workshopName: string;

  // Calendario
  workingDays: number;

  morningStart: string;
  morningEnd: string;

  afternoonStart: string;
  afternoonEnd: string;

  // Objetivo de ocupación
  targetOccupancy: number;

  // Capacidad diaria por sección
  bodyHoursPerDay: number;
  paintHoursPerDay: number;
  preparationHoursPerDay: number;
  mechanicsHoursPerDay: number;

  // Capacidad semanal (calculada inicialmente de forma fija)
  bodyHoursPerWeek: number;
  paintHoursPerWeek: number;
}