const days = [
  "Operario",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Total Horas",
];

export default function WeekHeader() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "220px repeat(5, 1fr) 140px",
        gap: "8px",
        marginBottom: "10px",
      }}
    >
      {days.map((day) => (
        <div
          key={day}
          style={{
            background: "#16324F",
            color: "white",
            padding: "14px",
            borderRadius: "8px",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {day}
        </div>
      ))}
    </div>
  );
}