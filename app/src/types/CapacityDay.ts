export interface CapacityDay {
  date: Date;

  bodyAvailable: number;
  bodyUsed: number;

  paintAvailable: number;
  paintUsed: number;

  preparationAvailable: number;
  preparationUsed: number;
}