import DayColumn from "./DayColumn";

type Props = {
  name: string;
};

export default function WeekRow({ name }: Props) {
  // Temporal: este componente será sustituido por CapacityGrid
  const totalHours = 0;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "220px repeat(5, 1fr) 140px",
        gap: "8px",
        marginBottom: "8px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "8px",
          padding: "12px",
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
        }}
      >
        {name}
      </div>

      <DayColumn operator={name} day="Lunes" />
      <DayColumn operator={name} day="Martes" />
      <DayColumn operator={name} day="Miércoles" />
      <DayColumn operator={name} day="Jueves" />
      <DayColumn operator={name} day="Viernes" />

      <div
        style={{
          background: "#ffffff",
          borderRadius: "8px",
          padding: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          color: "#16324F",
        }}
      >
        {totalHours} h
      </div>
    </div>
  );
}