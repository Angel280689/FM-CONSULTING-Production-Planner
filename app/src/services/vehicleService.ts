import type { Vehicle } from "../models/Vehicle";

class VehicleService {
  private vehicles: Vehicle[] = [];

  /**
   * Devuelve todos los vehículos.
   */
  getAll(): Vehicle[] {
    return [...this.vehicles];
  }

  /**
   * Añade un vehículo.
   */
  add(vehicle: Vehicle): void {
    this.vehicles.push(vehicle);
  }

  /**
   * Actualiza un vehículo existente.
   */
  update(vehicle: Vehicle): void {
    this.vehicles = this.vehicles.map((v) =>
      v.id === vehicle.id ? vehicle : v
    );
  }

  /**
   * Elimina un vehículo.
   */
  delete(id: string): void {
    this.vehicles = this.vehicles.filter(
      (v) => v.id !== id
    );
  }

  /**
   * Busca un vehículo por ID.
   */
  getById(id: string): Vehicle | undefined {
    return this.vehicles.find(
      (v) => v.id === id
    );
  }

  /**
   * Vacía la lista de vehículos.
   */
  clear(): void {
    this.vehicles = [];
  }

  /**
   * Reemplaza todos los vehículos.
   */
  setVehicles(vehicles: Vehicle[]): void {
    this.vehicles = [...vehicles];
  }
}

export const vehicleService = new VehicleService();