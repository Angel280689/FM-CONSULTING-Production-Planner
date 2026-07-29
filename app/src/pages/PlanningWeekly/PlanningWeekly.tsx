import WeekHeader from "./WeekHeader";
import WeekGrid from "./WeekGrid";
import CapacityGrid from "./CapacityGrid";

export default function PlanningWeekly() {
  return (
    <div>
      <h1
        style={{
          color: "#16324F",
          marginBottom: "10px",
        }}
      >
        Planificación Semanal
      </h1>

      <p
        style={{
          color: "#666",
          marginBottom: "25px",
        }}
      >
        Planificación de producción por capacidad.
      </p>

      <WeekHeader />

      {/* Agenda FM (Sprint 16.1) */}
      <CapacityGrid />

      {/* Agenda antigua (se eliminará cuando la nueva esté terminada) */}
      <div style={{ display: "none" }}>
        <WeekGrid />
      </div>
    </div>
  );
}