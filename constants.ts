export const CITIES = [
  "Mumbai", "Pune", "Delhi", "Bangalore", "Chennai", 
  "Hyderabad", "Goa", "Manali", "Jaipur", "Udaipur",
  "Ahmedabad", "Surat", "Kolkata", "Chandigarh", "Shimla"
];

export const BUS_OPERATORS = [
  "ZingBus", "IntrCity SmartBus", "VRL Logistics", "SRS Travels", 
  "Orange Tours", "KSRTC (Swift)", "MSRTC Shivneri", "Chartered Bus"
];

export const AMENITIES = [
  "WiFi", "Charging Point", "Water Bottle", "Blanket", 
  "Reading Light", "Emergency Exit", "Live Tracking"
];

// Helper to generate deterministic fake buses for a route
export const getMockBuses = (origin: string, destination: string): any[] => {
  // Seed-like generation based on string lengths
  const count = (origin.length + destination.length) % 5 + 3; // 3 to 8 buses
  
  return Array.from({ length: count }).map((_, i) => {
    const operator = BUS_OPERATORS[i % BUS_OPERATORS.length];
    const isSleeper = i % 2 === 0;
    const basePrice = 500 + (origin.length * 50) + (i * 100);
    
    return {
      id: `bus-${origin.substring(0,2)}-${destination.substring(0,2)}-${i}`,
      operator,
      type: isSleeper ? 'AC Sleeper (2+1)' : 'Volvo Multi-Axle AC Seater',
      departureTime: `${18 + i}:00`,
      arrivalTime: `0${6 + i}:30`,
      duration: `${8 + (i%3)}h 30m`,
      price: basePrice,
      origin,
      destination,
      rating: 3.5 + (i % 1.5),
      totalSeats: isSleeper ? 30 : 45,
      amenities: AMENITIES.slice(0, 4 + (i%3))
    };
  });
};
