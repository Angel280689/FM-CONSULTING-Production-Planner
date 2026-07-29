import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Vehicle } from "../models/Vehicle";
import type { Operator } from "../models/Operator";
import type { WorkshopSettings } from "../models/WorkshopSettings";

import { vehicleService } from "../services/vehicleService";
import { operators as initialOperators } from "../services/operators";
import { workshopSettings as initialSettings } from "../services/workshopSettings";

import { planVehicle } from "../services/planning/planningEngine";

type WorkshopContextType = {
  vehicles: Vehicle[];
  operators: Operator[];
  settings: WorkshopSettings;

  addVehicle: (vehicle: Vehicle) => void;

  updateVehicle: (vehicle: Vehicle) => void;

  deleteVehicle: (id: string) => void;
};

const WorkshopContext = createContext<
  WorkshopContextType | undefined
>(undefined);

type Props = {
  children: ReactNode;
};

export function WorkshopProvider({ children }: Props) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(
    vehicleService.getAll()
  );

  const [operators] =
    useState<Operator[]>(initialOperators);

  const [settings] =
    useState<WorkshopSettings>(initialSettings);

  const refreshVehicles = () => {
    setVehicles([...vehicleService.getAll()]);
  };

  const addVehicle = (vehicle: Vehicle) => {
    const planning = planVehicle(
      vehicle,
      settings,
      vehicleService.getAll()
    );

    const plannedVehicle: Vehicle = {
      ...vehicle,
      ...planning,
    };

    vehicleService.add(plannedVehicle);

    refreshVehicles();
  };

  const updateVehicle = (vehicle: Vehicle) => {
    vehicleService.update(vehicle);

    refreshVehicles();
  };

  const deleteVehicle = (id: string) => {
    vehicleService.delete(id);

    refreshVehicles();
  };

  return (
    <WorkshopContext.Provider
      value={{
        vehicles,
        operators,
        settings,

        addVehicle,

        updateVehicle,

        deleteVehicle,
      }}
    >
      {children}
    </WorkshopContext.Provider>
  );
}

export function useWorkshop() {
  const context = useContext(WorkshopContext);

  if (!context) {
    throw new Error(
      "useWorkshop debe utilizarse dentro de WorkshopProvider"
    );
  }

  return context;
}