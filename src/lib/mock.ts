import { addDays, format } from "date-fns";

export type Room = {
  id: string;
  number: string;
  type: "Single" | "Double" | "Suite";
  status: "Available" | "Occupied" | "Cleaning" | "Maintenance";
  rate: number;
};

export type Booking = {
  id: string;
  guest: string;
  roomNumber: string;
  checkIn: string; // ISO
  checkOut: string; // ISO
  status: "Confirmed" | "Checked-in" | "Checked-out" | "Cancelled";
  amount: number;
};

export type Guest = {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyTier: "Bronze" | "Silver" | "Gold" | "Platinum";
  totalNights: number;
};

export const rooms: Room[] = [
  { id: "1", number: "101", type: "Single", status: "Available", rate: 120 },
  { id: "2", number: "102", type: "Double", status: "Occupied", rate: 160 },
  { id: "3", number: "201", type: "Suite", status: "Cleaning", rate: 320 },
  { id: "4", number: "305", type: "Double", status: "Available", rate: 180 },
  { id: "5", number: "410", type: "Single", status: "Maintenance", rate: 110 },
  { id: "6", number: "411", type: "Suite", status: "Occupied", rate: 350 },
  { id: "7", number: "512", type: "Double", status: "Available", rate: 175 },
];

export const bookings: Booking[] = Array.from({ length: 16 }).map((_, i) => {
  const start = addDays(new Date(), -Math.floor(Math.random() * 10));
  const end = addDays(start, Math.floor(Math.random() * 5) + 1);
  const statusPool: Booking["status"][] = [
    "Confirmed",
    "Checked-in",
    "Checked-out",
    "Cancelled",
  ];
  return {
    id: String(i + 1),
    guest: `Guest ${i + 1}`,
    roomNumber: rooms[(i + 2) % rooms.length].number,
    checkIn: start.toISOString(),
    checkOut: end.toISOString(),
    status: statusPool[i % statusPool.length],
    amount: Math.floor(120 + Math.random() * 300),
  };
});

export const guests: Guest[] = Array.from({ length: 20 }).map((_, i) => ({
  id: String(i + 1),
  name: `Guest ${i + 1}`,
  email: `guest${i + 1}@example.com`,
  phone: `+1 555-01${(i + 1).toString().padStart(2, "0")}`,
  loyaltyTier: ["Bronze", "Silver", "Gold", "Platinum"][i % 4] as Guest["loyaltyTier"],
  totalNights: Math.floor(Math.random() * 50),
}));

export const kpis = {
  occupancy: 0.78,
  availableRooms: 42,
  revenueMTD: 128420,
  adr: 182,
};

export const revenueSeries = Array.from({ length: 12 }).map((_, i) => ({
  month: format(addDays(new Date(2025, 0, 1), i * 30), "LLL"),
  revenue: Math.floor(60000 + Math.random() * 40000),
}));

export const occupancySeries = Array.from({ length: 12 }).map((_, i) => ({
  month: format(addDays(new Date(2025, 0, 1), i * 30), "LLL"),
  occupancy: Math.round(55 + Math.random() * 40),
}));


