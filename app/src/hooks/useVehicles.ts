import { useState } from "react";
import { vehicleService } from "../services/vehicleService";

export function useVehicles() {
  const [vehicles, setVehicles] = useState(
    vehicleService.getAll()
  );

  return {
    vehicles,
    setVehicles,
  };
}