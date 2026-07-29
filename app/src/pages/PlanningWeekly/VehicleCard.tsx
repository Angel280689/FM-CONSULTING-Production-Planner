import type { Vehicle } from "../../models/Vehicle";

type Props = {
  vehicle: Vehicle;
};

function formatDate(date?: Date) {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("es-ES");
}

function getPriorityColor(priority?: number) {
  if ((priority ?? 0) >= 8) return "#d32f2f";
  if ((priority ?? 0) >= 5) return "#f57c00";
  return "#2e7d32";
}

export default function VehicleCard({ vehicle }: Props) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #d9e2ec",
        borderLeft: `6px solid ${getPriorityColor(vehicle.prioridad)}`,
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        boxShadow: "0 2px 6px rgba(0,0,0,.08)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: 15,
            color: "#16324F",
          }}
        >
          {vehicle.matricula}
        </div>

        <div
          style={{
            fontSize: 11,
            padding: "3px 8px",
            borderRadius: 20,
            background: "#16324F",
            color: "#fff",
          }}
        >
          {vehicle.estado}
        </div>
      </div>

      <div
        style={{
          marginTop: 4,
          fontWeight: 600,
        }}
      >
        {vehicle.marca} {vehicle.modelo}
      </div>

      <div
        style={{
          marginTop: 4,
          color: "#555",
          fontSize: 13,
        }}
      >
        👤 {vehicle.cliente}
      </div>

      <div
        style={{
          marginTop: 10,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 4,
          fontSize: 12,
        }}
      >
        <div>🔧 Chapa: {vehicle.horasChapa} h</div>
        <div>🟨 Prep: {vehicle.horasPreparacion} h</div>
        <div>🎨 Pintura: {vehicle.horasPintura} h</div>
        <div>🔩 Montaje: {vehicle.horasMontaje} h</div>
      </div>

      <div
        style={{
          marginTop: 10,
          fontWeight: 700,
          color: "#16324F",
        }}
      >
        Total: {vehicle.horasTotales} h
      </div>

      <div
        style={{
          marginTop: 8,
          fontSize: 12,
          color: "#666",
        }}
      >
        🚗 {vehicle.compania}
      </div>

      <div
        style={{
          marginTop: 4,
          fontSize: 12,
          color: "#666",
        }}
      >
        📅 Entrega: {formatDate(vehicle.fechaEntregaPrevista)}
      </div>

      <div
        style={{
          marginTop: 8,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
        }}
      >
        <span>
          📦 {vehicle.estadoRecambio.replace("_", " ")}
        </span>

        <span>
          Prioridad: {vehicle.prioridad ?? 0}
        </span>
      </div>
    </div>
  );
}