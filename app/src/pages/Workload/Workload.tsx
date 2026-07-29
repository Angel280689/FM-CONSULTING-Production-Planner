import { useWorkshop } from "../../context/WorkshopContext";

import DayColumn from "../../components/planning/DayColumn";
import VehicleCard from "../../components/planning/VehicleCard";

const days = [
  "LUNES",
  "MARTES",
  "MIÉRCOLES",
  "JUEVES",
  "VIERNES",
];

export default function Workload() {
  const { vehicles, settings } = useWorkshop();

  return (
    <div style={{ padding: 25 }}>
      <h1
        style={{
          marginTop: 0,
          color: "#16324F",
        }}
      >
        🏭 Carga de Trabajo
      </h1>

      <p
        style={{
          color: "#666",
          marginBottom: 30,
        }}
      >
        Planificación semanal de producción
      </p>

      {/* ================= CHAPA ================= */}

      <div style={{ marginBottom: 40 }}>
        <h2
          style={{
            color: "#16324F",
            marginBottom: 15,
          }}
        >
          🔨 CHAPA
        </h2>

        <div
          style={{
            display: "flex",
            gap: 12,
          }}
        >
          {days.map((day, index) => (
            <DayColumn key={day} title={day}>
              {vehicles
                .filter(
                  (vehicle) => vehicle.planningDay === index
                )
                .map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                  />
                ))}
            </DayColumn>
          ))}
        </div>
      </div>

      {/* ================= PINTURA ================= */}

      <div style={{ marginBottom: 40 }}>
        <h2
          style={{
            color: "#16324F",
            marginBottom: 15,
          }}
        >
          🎨 PINTURA
        </h2>

        <div
          style={{
            display: "flex",
            gap: 12,
          }}
        >
          {days.map((day, index) => (
            <DayColumn key={day} title={day}>
              {vehicles
                .filter(
                  (vehicle) => vehicle.paintDay === index
                )
                .map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                  />
                ))}
            </DayColumn>
          ))}
        </div>
      </div>

      {/* ================= RESUMEN ================= */}

      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 30,
        }}
      >
        <div
          style={{
            flex: 1,
            background: "#F4F6F9",
            borderRadius: 10,
            padding: 20,
          }}
        >
          <h3>🔨 Chapa</h3>

          <p>
            Vehículos:{" "}
            {
              vehicles.filter(
                (v) => v.planningDay !== undefined
              ).length
            }
          </p>

          <strong>
            {settings.bodyHoursPerDay} h disponibles/día
          </strong>
        </div>

        <div
          style={{
            flex: 1,
            background: "#F4F6F9",
            borderRadius: 10,
            padding: 20,
          }}
        >
          <h3>🎨 Pintura</h3>

          <p>
            Vehículos:{" "}
            {
              vehicles.filter(
                (v) => v.paintDay !== undefined
              ).length
            }
          </p>

          <strong>
            {settings.paintHoursPerDay} h disponibles/día
          </strong>
        </div>
      </div>
    </div>
  );
}