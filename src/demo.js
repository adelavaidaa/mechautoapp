export const roles = [
  { name: "Client", icon: "bi-car-front", pages: ["Programările mele", "Programare nouă", "Garaj"] },
  { name: "Mecanic", icon: "bi-wrench-adjustable", pages: ["Atelier", "Stocuri"] },
  { name: "Magaziner", icon: "bi-box-seam", pages: ["Stocuri"] },
];

export function localDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

export const initialCars = [
  { model: "Dacia Logan", plate: "B 42 MCH", year: 2021 },
  { model: "Renault Clio", plate: "B 17 AUT", year: 2019 },
];

export const initialRequests = [
  { id: 1, car: initialCars[0], service: "Diagnoză", symptoms: "Motorul pornește greu dimineața.", date: localDate(), slot: "11:00 – 12:00", status: "De preluat" },
  { id: 2, car: initialCars[1], service: "Schimb anvelope", symptoms: "Montare anvelope de iarnă.", date: localDate(), slot: "14:30 – 15:30", status: "În lucru", mechanic: "Mihai Ionescu" },
  { id: 3, car: initialCars[0], service: "Revizie", symptoms: "Schimb filtre.", date: localDate(-14), slot: "09:00 – 10:00", status: "Finalizată", mechanic: "Mihai Ionescu" },
];
