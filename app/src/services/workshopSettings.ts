import type { WorkshopSettings } from "../models/WorkshopSettings";

export const workshopSettings: WorkshopSettings = {
  workshopName: "FM CONSULTING DEMO",

  workingDays: 5,

  morningStart: "08:30",
  morningEnd: "14:00",

  afternoonStart: "15:30",
  afternoonEnd: "19:00",

  targetOccupancy: 85,

  // Capacidad diaria
  bodyHoursPerDay: 16,
  paintHoursPerDay: 16,
  preparationHoursPerDay: 8,
  mechanicsHoursPerDay: 8,

  // Capacidad semanal
  bodyHoursPerWeek: 80,
  paintHoursPerWeek: 80,
};