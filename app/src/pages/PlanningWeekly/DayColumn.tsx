import VehicleCard from "./VehicleCard";
import { vehicleService } from "../../services/vehicleService";

type Props = {
  operator: string;
  day: string;
};

export default function DayColumn({ operator, day }: Props) {
  const vehicles = vehicleService.getAll();

  const dayVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.operator === operator &&
      vehicle.day === day
  );

  return (
    <div
      style={{
        minHeight: "180px",
        background: "#f8f9fb",
        borderRadius: "10px",
        padding: "10px",
      }}
    >
      {dayVehicles.map((vehicle) => (
        <VehicleCard
          key={vehicle.id}
          plate={vehicle.plate}
          hours={vehicle.hours}
          company={vehicle.company}
        />
      ))}
    </div>
  );
}