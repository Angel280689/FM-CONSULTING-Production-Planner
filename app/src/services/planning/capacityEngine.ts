import type { CapacityDay } from "../../types/CapacityDay";
import type { WorkshopSettings } from "../../models/WorkshopSettings";

/**
 * Crea la capacidad inicial de un día de trabajo.
 */
export function createCapacityDay(
  date: Date,
  settings: WorkshopSettings
): CapacityDay {

  return {
    date,

    bodyAvailable: settings.bodyHoursPerDay,
    bodyUsed: 0,

    paintAvailable: settings.paintHoursPerDay,
    paintUsed: 0,

    preparationAvailable: settings.preparationHoursPerDay,
    preparationUsed: 0,
  };
}

/**
 * Calcula las horas libres de chapa.
 */
export function getBodyFreeHours(day: CapacityDay): number {
  return day.bodyAvailable - day.bodyUsed;
}

/**
 * Calcula las horas libres de pintura.
 */
export function getPaintFreeHours(day: CapacityDay): number {
  return day.paintAvailable - day.paintUsed;
}

/**
 * Calcula las horas libres de preparación.
 */
export function getPreparationFreeHours(day: CapacityDay): number {
  return day.preparationAvailable - day.preparationUsed;
}