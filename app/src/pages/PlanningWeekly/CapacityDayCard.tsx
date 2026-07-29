import { useWorkshop } from "../../context/WorkshopContext";
import { workshopSettings } from "../../services/workshopSettings";
import VehicleCard from "./VehicleCard";

type Props = {
  date: Date;
};

function isSameDay(date1: Date, date2: Date) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

function getPercentage(used: number, available: number) {
  if (available <= 0) return 0;

  return Math.min((used / available) * 100, 100);
}

function getColor(percentage: number) {
  if (percentage >= 100) return "#F44336";

  if (percentage >= 80) return "#FF9800";

  return "#4CAF50";
}

function ProgressBar({
  title,
  used,
  available,
}: {
  title: string;
  used: number;
  available: number;
}) {
  const free = Math.max(available - used, 0);

  return (
    <div style={{ marginBottom: 18 }}>
      <strong>{title}</strong>

      <div
        style={{
          height: 10,
          background: "#ECECEC",
          borderRadius: 5,
          overflow: "hidden",
          marginTop: 6,
        }}
      >
        <div
          style={{
            width: `${getPercentage(used, available)}%`,
            background: getColor(
              getPercentage(used, available)
            ),
            height: "100%",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13,
          color: "#555",
          marginTop: 6,
        }}
      >
        <span>
          {used.toFixed(1)} / {available.toFixed(1)} h
        </span>

        <span
          style={{
            fontWeight: 600,
            color:
              free <= 2
                ? "#F44336"
                : "#2E7D32",
          }}
        >
          Libres: {free.toFixed(1)} h
        </span>
      </div>
    </div>
  );
}

export default function CapacityDayCard({ date }: Props) {
  const { vehicles } = useWorkshop();

  const plannedVehicles = vehicles.filter((vehicle) => {
  if (!vehicle.fechaCabina) return false;

  return isSameDay(vehicle.fechaCabina, date);
});

  const bodyOccupied = plannedVehicles.reduce(
    (t, v) => t + v.horasChapa,
    0
  );

  const paintOccupied = plannedVehicles.reduce(
    (t, v) => t + v.horasPintura,
    0
  );

  const preparationOccupied = Math.max(
    0,
    plannedVehicles.reduce(
      (t, v) =>
        t +
        (v.horasTotales -
          v.horasChapa -
          v.horasPintura),
      0
    )
  );

  const dayName = date.toLocaleDateString("es-ES", {
    weekday: "long",
  });

  const formattedDate = date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
  });

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 18,
        minHeight: 450,
        boxShadow: "0 3px 8px rgba(0,0,0,.08)",
      }}
    >
      <h3
        style={{
          marginTop: 0,
          color: "#16324F",
          textTransform: "capitalize",
        }}
      >
        {dayName}
      </h3>

      <div
        style={{
          fontSize: 13,
          color: "#666",
          marginBottom: 18,
        }}
      >
        {formattedDate}
      </div>

      <ProgressBar
        title="Chapa"
        used={bodyOccupied}
        available={workshopSettings.bodyHoursPerDay}
      />

      <ProgressBar
        title="Preparación"
        used={preparationOccupied}
        available={workshopSettings.preparationHoursPerDay}
      />

      <ProgressBar
        title="Pintura"
        used={paintOccupied}
        available={workshopSettings.paintHoursPerDay}
      />

      <hr
        style={{
          margin: "20px 0",
          border: "none",
          borderTop: "1px solid #E5E5E5",
        }}
      />

      {plannedVehicles.length === 0 ? (
        <div
          style={{
            color: "#999",
            textAlign: "center",
            marginTop: 40,
          }}
        >
          Sin vehículos planificados
        </div>
      ) : (
        plannedVehicles.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
          />
        ))
      )}
    </div>
  );
}