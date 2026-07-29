import type { Vehicle } from "../../models/Vehicle";
import type { GridColDef } from "@mui/x-data-grid";

import { FMTable } from "../ui";

type Props = {
  vehicles: Vehicle[];
};

const formatDate = (value?: Date) => {
  if (!value) return "";

  const date = new Date(value);

  return date.toLocaleDateString("es-ES");
};

const columns: GridColDef[] = [
  {
    field: "matricula",
    headerName: "Matrícula",
    flex: 1,
  },
  {
    field: "cliente",
    headerName: "Cliente",
    flex: 1.2,
  },
  {
    field: "compania",
    headerName: "Compañía",
    flex: 1.2,
  },
  {
    field: "horasChapa",
    headerName: "Chapa",
    width: 90,
  },
  {
    field: "horasPintura",
    headerName: "Pintura",
    width: 90,
  },
  {
    field: "fechaEntrada",
    headerName: "Entrada",
    width: 120,
    valueFormatter: (value) => formatDate(value as Date),
  },
  {
    field: "fechaPintura",
    headerName: "Pintura",
    width: 120,
    valueFormatter: (value) => formatDate(value as Date),
  },
  {
    field: "fechaEntregaPrevista",
    headerName: "Entrega",
    width: 120,
    valueFormatter: (value) => formatDate(value as Date),
  },
  {
    field: "estado",
    headerName: "Estado",
    width: 130,
  },
];

export default function VehicleTable({ vehicles }: Props) {
  return (
    <FMTable
      rows={vehicles}
      columns={columns}
    />
  );
}