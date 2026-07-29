import CapacityDayCard from "./CapacityDayCard";

function getWeekDays(): Date[] {
  const today = new Date();

  const monday = new Date(today);

  const day = monday.getDay();

  const diff = day === 0 ? -6 : 1 - day;

  monday.setDate(monday.getDate() + diff);

  return Array.from({ length: 5 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

export default function CapacityGrid() {
  const weekDays = getWeekDays();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {weekDays.map((date) => (
        <CapacityDayCard
          key={date.toISOString()}
          date={date}
        />
      ))}
    </div>
  );
}