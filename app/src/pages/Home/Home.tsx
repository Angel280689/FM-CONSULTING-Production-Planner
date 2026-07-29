import { FMCard, FMPage } from "../../components/ui";
import KPI from "../../components/ui/KPI";

export default function Home() {
  return (
    <FMPage
      title="FM CONSULTING"
      subtitle="Production Planning System"
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <KPI title="Horas disponibles" value="720 h" />
        <KPI title="Horas vendidas" value="598 h" color="#28a745" />
        <KPI title="Ocupación" value="83 %" color="#ff9800" />
        <KPI title="Vehículos" value="42" color="#0066cc" />
      </div>

      <FMCard>
        <h3>Bienvenido</h3>

        <p>
          Este será el centro de control del sistema de planificación por
          capacidad.
        </p>
      </FMCard>

      <div style={{ height: 20 }} />

      <FMCard>
        <h3>Estado del sistema</h3>

        <p>✅ React funcionando</p>
        <p>✅ Layout profesional</p>
        <p>✅ Componentes reutilizables</p>
        <p>✅ FM Engine preparado</p>
      </FMCard>
    </FMPage>
  );
}