import type { Vehicle } from "../../models/Vehicle";

type Props = {
  vehicle: Vehicle;
};

export default function VehicleCard({ vehicle }: Props) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 8,
        padding: 10,
        marginBottom: 8,
        borderLeft: "5px solid #1F4E79",
        boxShadow: "0 2px 6px rgba(0,0,0,.08)",
      }}
    >
      <strong>{vehicle.matricula}</strong>

      <br />

      {vehicle.marca} {vehicle.modelo}

      <br />

      🔨 {vehicle.horasChapa} h

      <br />

      🎨 {vehicle.horasPintura} h
    </div>
  );
}