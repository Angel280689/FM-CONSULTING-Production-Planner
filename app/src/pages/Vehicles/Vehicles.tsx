import { useState } from "react";

import type { Vehicle } from "../../models/Vehicle";

import VehicleTable from "../../components/vehicles/VehicleTable";
import VehicleDialog from "../../components/vehicles/VehicleDialog";

import {
  FMPage,
  FMCard,
  FMButton,
} from "../../components/ui";

import { useWorkshop } from "../../context/WorkshopContext";

export default function Vehicles() {
  const {
    vehicles,
    addVehicle,
  } = useWorkshop();

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const openDialog = () => {
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
  };

  const handleSaveVehicle = (
    vehicle: Vehicle
  ) => {
    addVehicle(vehicle);
    closeDialog();
  };

  return (
    <FMPage
      title="Gestión de Vehículos"
      subtitle="Registro y planificación automática de vehículos."
    >
      <FMCard>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#16324F",
            }}
          >
            Vehículos registrados
          </h2>

          <div
            style={{
              width: 220,
            }}
          >
            <FMButton
              onClick={openDialog}
            >
              + Nuevo vehículo
            </FMButton>
          </div>

        </div>

        <VehicleTable
          vehicles={vehicles}
        />

        <VehicleDialog
          open={dialogOpen}
          onClose={closeDialog}
          onSave={handleSaveVehicle}
        />

      </FMCard>
    </FMPage>
  );
}
