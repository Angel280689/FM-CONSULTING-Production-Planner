import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useWorkshop } from "../../context/WorkshopContext";
import VehicleCard from "../PlanningWeekly/VehicleCard";

export default function Agenda() {
  const navigate = useNavigate();

  const { vehicles } = useWorkshop();

  const days = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
  ];

  return (
    <div
      style={{
        padding: 25,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 25,
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>📅 Agenda</h1>

          <p style={{ color: "#666" }}>
            Agenda de recepción de vehículos
          </p>
        </div>

        <Button
          variant="contained"
          onClick={() => navigate("/vehicles")}
        >
          Nuevo Vehículo
        </Button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5,1fr)",
          gap: 20,
        }}
      >
        {days.map((day, index) => {
          const dayVehicles = vehicles.filter(
            (v) => v.planningDay === index
          );

          return (
            <div
              key={day}
              style={{
                background: "#f5f5f5",
                borderRadius: 10,
                padding: 15,
                minHeight: 600,
              }}
            >
              <h3
                style={{
                  textAlign: "center",
                  marginTop: 0,
                }}
              >
                {day}
              </h3>

              {dayVehicles.length === 0 ? (
                <p
                  style={{
                    color: "#999",
                    textAlign: "center",
                    fontSize: 13,
                  }}
                >
                  Sin vehículos
                </p>
              ) : (
                dayVehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                  />
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}