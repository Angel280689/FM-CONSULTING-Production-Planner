import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";

import { FMButton } from "../ui";

type VehicleToolbarProps = {
  onNewVehicle: () => void;
};

export default function VehicleToolbar({
  onNewVehicle,
}: VehicleToolbarProps) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 3,
      }}
    >
      <Typography
  variant="h5"
  sx={{
    fontWeight: "bold",
  }}
>
  Gestión de Vehículos
</Typography>

      <Box sx={{ width: 220 }}>
        <FMButton onClick={onNewVehicle}>
          <AddIcon sx={{ mr: 1 }} />
          Nuevo vehículo
        </FMButton>
      </Box>
    </Box>
  );
}