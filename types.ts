export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // stored locally for simulation
  phone: string;
}

export interface Bus {
  id: string;
  operator: string;
  type: 'AC Sleeper' | 'AC Seater' | 'Non-AC Sleeper' | 'Non-AC Seater' | 'Volvo Multi-Axle';
  departureTime: string; // ISO string or HH:mm format
  arrivalTime: string;
  duration: string;
  price: number;
  origin: string;
  destination: string;
  rating: number;
  totalSeats: number;
  amenities: string[];
}

export interface Seat {
  id: string;
  row: number;
  col: number;
  isBooked: boolean;
  isLadies: boolean;
  type: 'sleeper' | 'seater';
  price: number; // Dynamic pricing per seat potentially
}

export interface Booking {
  id: string;
  userId: string;
  busId: string;
  busDetails: Bus; // Snapshot of bus details
  date: string;
  selectedSeats: string[]; // Seat IDs
  totalAmount: number;
  passengerDetails: {
    name: string;
    age: string;
    gender: 'Male' | 'Female' | 'Other';
  }[];
  status: 'confirmed' | 'cancelled';
  bookedAt: string;
}

export interface SearchParams {
  origin: string;
  destination: string;
  date: string;
}

export interface TravelInsight {
  summary: string;
  weather: string;
  tips: string[];
}
