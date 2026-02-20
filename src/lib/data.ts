export type LiftStatus = "open" | "closed" | "wind-hold";
export type TrailDifficulty = "beginner" | "intermediate" | "advanced" | "expert";

export interface Lift {
  id: string;
  name: string;
  status: LiftStatus;
  elevation: number;
  capacity: number;
  waitMinutes: number;
}

export interface Trail {
  id: string;
  name: string;
  difficulty: TrailDifficulty;
  elevation: number;
  lengthKm: number;
  snowDepthCm: number;
  groomed: boolean;
}

export interface Conditions {
  temperatureC: number;
  windSpeedKmh: number;
  snowDepthBaseCm: number;
  snowDepthSummitCm: number;
  snowfallLast24hCm: number;
  snowfallLast48hCm: number;
  visibility: "clear" | "partly-cloudy" | "overcast" | "fog";
  avalancheRisk: "low" | "moderate" | "considerable" | "high";
}

export interface RentalItem {
  id: string;
  name: string;
  category: "ski" | "snowboard" | "clothing" | "accessories";
  pricePerDay: number;
  sizes: string[];
  available: boolean;
}

export interface Lesson {
  id: string;
  name: string;
  level: TrailDifficulty;
  durationHours: number;
  price: number;
  maxStudents: number;
  spotsLeft: number;
  time: string;
}

export const lifts: Lift[] = [
  { id: "l1", name: "Summit Express", status: "open", elevation: 3200, capacity: 6, waitMinutes: 8 },
  { id: "l2", name: "North Ridge", status: "open", elevation: 2800, capacity: 4, waitMinutes: 3 },
  { id: "l3", name: "Glacier Chair", status: "wind-hold", elevation: 3400, capacity: 4, waitMinutes: 0 },
  { id: "l4", name: "Village Gondola", status: "open", elevation: 2200, capacity: 8, waitMinutes: 12 },
  { id: "l5", name: "Pine Bowl", status: "closed", elevation: 2600, capacity: 4, waitMinutes: 0 },
  { id: "l6", name: "Eagle Quad", status: "open", elevation: 3000, capacity: 4, waitMinutes: 5 },
  { id: "l7", name: "Snowfield Triple", status: "open", elevation: 2900, capacity: 3, waitMinutes: 2 },
  { id: "l8", name: "Timberline Express", status: "closed", elevation: 2500, capacity: 6, waitMinutes: 0 },
];

export const trails: Trail[] = [
  { id: "t1", name: "Bunny Slope", difficulty: "beginner", elevation: 2200, lengthKm: 0.8, snowDepthCm: 95, groomed: true },
  { id: "t2", name: "Meadow Run", difficulty: "beginner", elevation: 2300, lengthKm: 1.2, snowDepthCm: 100, groomed: true },
  { id: "t3", name: "Pine Trail", difficulty: "intermediate", elevation: 2600, lengthKm: 2.4, snowDepthCm: 120, groomed: true },
  { id: "t4", name: "Ridge Line", difficulty: "intermediate", elevation: 2800, lengthKm: 3.1, snowDepthCm: 135, groomed: true },
  { id: "t5", name: "Powder Bowl", difficulty: "intermediate", elevation: 2900, lengthKm: 2.8, snowDepthCm: 150, groomed: false },
  { id: "t6", name: "Storm Chute", difficulty: "advanced", elevation: 3100, lengthKm: 1.9, snowDepthCm: 160, groomed: false },
  { id: "t7", name: "North Face", difficulty: "advanced", elevation: 3200, lengthKm: 2.2, snowDepthCm: 170, groomed: false },
  { id: "t8", name: "Avalanche Alley", difficulty: "expert", elevation: 3400, lengthKm: 1.5, snowDepthCm: 180, groomed: false },
  { id: "t9", name: "Cornice Drop", difficulty: "expert", elevation: 3350, lengthKm: 1.1, snowDepthCm: 175, groomed: false },
  { id: "t10", name: "Glacier Traverse", difficulty: "advanced", elevation: 3300, lengthKm: 4.2, snowDepthCm: 165, groomed: false },
  { id: "t11", name: "Family Mile", difficulty: "beginner", elevation: 2250, lengthKm: 1.6, snowDepthCm: 90, groomed: true },
  { id: "t12", name: "Timber Creek", difficulty: "intermediate", elevation: 2700, lengthKm: 2.0, snowDepthCm: 130, groomed: true },
];

export const conditions: Conditions = {
  temperatureC: -8,
  windSpeedKmh: 22,
  snowDepthBaseCm: 95,
  snowDepthSummitCm: 180,
  snowfallLast24hCm: 15,
  snowfallLast48hCm: 32,
  visibility: "partly-cloudy",
  avalancheRisk: "moderate",
};

export const rentalItems: RentalItem[] = [
  { id: "r1", name: "All-Mountain Ski Package", category: "ski", pricePerDay: 65, sizes: ["140cm", "150cm", "160cm", "170cm", "180cm"], available: true },
  { id: "r2", name: "Performance Ski Package", category: "ski", pricePerDay: 95, sizes: ["155cm", "165cm", "175cm"], available: true },
  { id: "r3", name: "Junior Ski Package", category: "ski", pricePerDay: 40, sizes: ["100cm", "110cm", "120cm", "130cm"], available: true },
  { id: "r4", name: "Freestyle Snowboard", category: "snowboard", pricePerDay: 60, sizes: ["145cm", "152cm", "158cm"], available: true },
  { id: "r5", name: "All-Mountain Snowboard", category: "snowboard", pricePerDay: 55, sizes: ["150cm", "156cm", "162cm"], available: false },
  { id: "r6", name: "Insulated Jacket", category: "clothing", pricePerDay: 30, sizes: ["S", "M", "L", "XL"], available: true },
  { id: "r7", name: "Snow Pants", category: "clothing", pricePerDay: 25, sizes: ["S", "M", "L", "XL"], available: true },
  { id: "r8", name: "Helmet", category: "accessories", pricePerDay: 12, sizes: ["S", "M", "L"], available: true },
  { id: "r9", name: "Goggles", category: "accessories", pricePerDay: 10, sizes: ["One Size"], available: true },
  { id: "r10", name: "Gloves", category: "accessories", pricePerDay: 8, sizes: ["S", "M", "L", "XL"], available: true },
];

export const lessons: Lesson[] = [
  { id: "le1", name: "First Timer Basics", level: "beginner", durationHours: 2, price: 85, maxStudents: 8, spotsLeft: 3, time: "09:00" },
  { id: "le2", name: "Beginner Progression", level: "beginner", durationHours: 3, price: 110, maxStudents: 6, spotsLeft: 1, time: "10:00" },
  { id: "le3", name: "Parallel Turn Clinic", level: "intermediate", durationHours: 2, price: 95, maxStudents: 6, spotsLeft: 4, time: "09:30" },
  { id: "le4", name: "Mogul Techniques", level: "intermediate", durationHours: 2, price: 100, maxStudents: 4, spotsLeft: 2, time: "13:00" },
  { id: "le5", name: "Off-Piste Fundamentals", level: "advanced", durationHours: 3, price: 150, maxStudents: 4, spotsLeft: 0, time: "09:00" },
  { id: "le6", name: "Steep and Deep", level: "advanced", durationHours: 4, price: 200, maxStudents: 3, spotsLeft: 2, time: "08:30" },
  { id: "le7", name: "Freeride Masterclass", level: "expert", durationHours: 4, price: 250, maxStudents: 3, spotsLeft: 1, time: "08:00" },
  { id: "le8", name: "Kids Adventure Camp", level: "beginner", durationHours: 4, price: 120, maxStudents: 10, spotsLeft: 5, time: "09:00" },
];
