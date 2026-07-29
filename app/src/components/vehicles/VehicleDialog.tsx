import { useMemo, useState } from "react";

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";

import type {
  Vehicle,
  EstadoRecambio,
} from "../../models/Vehicle";

import { FMButton, FMInput } from "../ui";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (vehicle: Vehicle) => void;
};

export default function VehicleDialog({
  open,
  onClose,
  onSave,
}: Props) {
    const [matricula, setMatricula] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [cliente, setCliente] = useState("");
  const [compania, setCompania] = useState("");

  const [fechaEntrada, setFechaEntrada] = useState("");
  const [fechaCompromiso, setFechaCompromiso] = useState("");

  const [horasChapa, setHorasChapa] = useState("");
  const [horasPreparacion, setHorasPreparacion] = useState("");
  const [horasPintura, setHorasPintura] = useState("");
  const [horasMontaje, setHorasMontaje] = useState("");

  const [estadoRecambio, setEstadoRecambio] =
    useState<EstadoRecambio>("NO_NECESARIO");

  const [observaciones, setObservaciones] = useState("");

  const [prioridad, setPrioridad] = useState("0");

  const [error, setError] = useState("");

  const totalHoras = useMemo(() => {
    return (
      (Number(horasChapa) || 0) +
      (Number(horasPreparacion) || 0) +
      (Number(horasPintura) || 0) +
      (Number(horasMontaje) || 0)
    );
  }, [
    horasChapa,
    horasPreparacion,
    horasPintura,
    horasMontaje,
  ]);

  const limpiarFormulario = () => {
    setMatricula("");
    setMarca("");
    setModelo("");
    setCliente("");
    setCompania("");

    setFechaEntrada("");
    setFechaCompromiso("");

    setHorasChapa("");
    setHorasPreparacion("");
    setHorasPintura("");
    setHorasMontaje("");

    setEstadoRecambio("NO_NECESARIO");

    setObservaciones("");

    setPrioridad("0");

    setError("");
  };

  const handleClose = () => {
    limpiarFormulario();
    onClose();
  };
    const handleSave = () => {
    setError("");

    if (!matricula.trim()) {
      setError("Debe introducir la matrícula.");
      return;
    }

    if (!fechaEntrada) {
      setError("Debe seleccionar la fecha de entrada.");
      return;
    }

    const chapa = Number(horasChapa);
    const preparacion = Number(horasPreparacion);
    const pintura = Number(horasPintura);
    const montaje = Number(horasMontaje);
    const prioridadNumero = Number(prioridad);

    if (isNaN(chapa) || chapa < 0) {
      setError("Las horas de chapa no son válidas.");
      return;
    }

    if (isNaN(preparacion) || preparacion < 0) {
      setError("Las horas de preparación no son válidas.");
      return;
    }

    if (isNaN(pintura) || pintura < 0) {
      setError("Las horas de pintura no son válidas.");
      return;
    }

    if (isNaN(montaje) || montaje < 0) {
      setError("Las horas de montaje no son válidas.");
      return;
    }

    if (chapa + preparacion + pintura + montaje <= 0) {
      setError(
        "Debe introducir al menos horas en una fase de trabajo."
      );
      return;
    }

    const vehicle: Vehicle = {
      id: crypto.randomUUID(),

      matricula: matricula.trim().toUpperCase(),
      marca: marca.trim(),
      modelo: modelo.trim(),
      cliente: cliente.trim(),
      compania: compania.trim(),

      fechaEntrada: new Date(fechaEntrada),

      fechaCompromiso: fechaCompromiso
        ? new Date(fechaCompromiso)
        : undefined,

      horasChapa: chapa,
      horasPreparacion: preparacion,
      horasPintura: pintura,
      horasMontaje: montaje,

      horasTotales:
        chapa +
        preparacion +
        pintura +
        montaje,

      estadoRecambio,

      estado: "PENDIENTE",

      fechaInicioChapa: undefined,
      fechaInicioPreparacion: undefined,
      fechaCabina: undefined,
      fechaMontaje: undefined,
      fechaEntregaPrevista: undefined,

      observaciones:
        observaciones.trim() || undefined,

      prioridad: isNaN(prioridadNumero)
        ? 0
        : prioridadNumero,
    };

    onSave(vehicle);

    limpiarFormulario();

    onClose();
  };
    return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>Nuevo vehículo</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {error && (
            <Alert severity="error">
              {error}
            </Alert>
          )}

          <Typography variant="h6">
            Datos generales
          </Typography>

          <FMInput
            label="Matrícula"
            value={matricula}
            onChange={setMatricula}
          />

          <FMInput
            label="Marca"
            value={marca}
            onChange={setMarca}
          />

          <FMInput
            label="Modelo"
            value={modelo}
            onChange={setModelo}
          />

          <FMInput
            label="Cliente"
            value={cliente}
            onChange={setCliente}
          />

          <FMInput
            label="Compañía"
            value={compania}
            onChange={setCompania}
          />

          <Divider />

          <Typography variant="h6">
            Fechas
          </Typography>

          <TextField
            fullWidth
            type="date"
            label="Fecha entrada"
            value={fechaEntrada}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
            onChange={(e) =>
              setFechaEntrada(e.target.value)
            }
          />

          <TextField
            fullWidth
            type="date"
            label="Fecha compromiso"
            value={fechaCompromiso}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
            onChange={(e) =>
              setFechaCompromiso(e.target.value)
            }
          />

          <Divider />

          <Typography variant="h6">
            Producción
          </Typography>

          <FMInput
            label="Horas chapa"
            type="number"
            value={horasChapa}
            onChange={setHorasChapa}
          />

          <FMInput
            label="Horas preparación"
            type="number"
            value={horasPreparacion}
            onChange={setHorasPreparacion}
          />

          <FMInput
            label="Horas pintura"
            type="number"
            value={horasPintura}
            onChange={setHorasPintura}
          />

          <FMInput
            label="Horas montaje"
            type="number"
            value={horasMontaje}
            onChange={setHorasMontaje}
          />

          <Alert severity="info">
            Horas totales: <strong>{totalHoras}</strong>
          </Alert>

          <Divider />

          <Typography variant="h6">
            Estado recambio
          </Typography>

          <TextField
            select
            fullWidth
            value={estadoRecambio}
            label="Estado recambio"
            onChange={(e) =>
              setEstadoRecambio(
                e.target.value as EstadoRecambio
              )
            }
          >
            <MenuItem value="NO_NECESARIO">
              No necesario
            </MenuItem>

            <MenuItem value="PENDIENTE">
              Pendiente
            </MenuItem>

            <MenuItem value="PEDIDO">
              Pedido
            </MenuItem>

            <MenuItem value="DISPONIBLE">
              Disponible
            </MenuItem>
          </TextField>

          <Divider />

          <Typography variant="h6">
            Información adicional
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Observaciones"
            value={observaciones}
            onChange={(e) =>
              setObservaciones(e.target.value)
            }
          />

          <FMInput
            label="Prioridad"
            type="number"
            value={prioridad}
            onChange={setPrioridad}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <FMButton
          variant="outlined"
          onClick={handleClose}
        >
          Cancelar
        </FMButton>

        <FMButton onClick={handleSave}>
          Guardar vehículo
        </FMButton>
      </DialogActions>
    </Dialog>
  );
}