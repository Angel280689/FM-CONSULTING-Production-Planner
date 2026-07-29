export interface Operator {
  id: number;
  name: string;
  specialty: "Chapista" | "Pintor";
  dailyHours: number;
  active: boolean;
}