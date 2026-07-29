import WeekRow from "./WeekRow";

const operators = [
  "Chapista 1",
  "Chapista 2",
  "Pintor 1",
  "Pintor 2",
];

export default function WeekGrid() {
  return (
    <>
      {operators.map((operator) => (
        <WeekRow
          key={operator}
          name={operator}
        />
      ))}
    </>
  );
}