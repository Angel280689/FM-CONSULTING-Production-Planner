import { FMPage, FMStatCard } from "../../components/ui";

import { useWorkshop } from "../../context/WorkshopContext";
import { calculateWorkshopLoad } from "../../services/engine/fmEngine";

export default function Dashboard() {
  const { vehicles, operators } = useWorkshop();

  const workshop = calculateWorkshopLoad(
    vehicles,
    operators
  );

  return (
    <FMPage
      title="Dashboard"
      subtitle="Estado general del taller"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        <FMStatCard
          title="Carga del Taller"
          value={`${workshop.workload}%`}
          subtitle="Nivel de ocupación actual"
        />

        <FMStatCard
          title="Horas Disponibles"
          value={workshop.availableHours}
          subtitle="Capacidad diaria"
        />

        <FMStatCard
          title="Horas Planificadas"
          value={workshop.plannedHours}
          subtitle="Trabajo asignado"
        />

        <FMStatCard
          title="Horas Libres"
          value={workshop.freeHours}
          subtitle="Capacidad restante"
        />
      </div>
    </FMPage>
  );
}