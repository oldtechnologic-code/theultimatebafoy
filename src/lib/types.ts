export interface VehicleCategory {
  id: string;
  name: string;
  basePriceDay: number;
  price3to6Days: number | null;
  price7plusDays: number | null;
  icon: string | null;
}

export interface PublicVehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  color: string | null;
  fuelType: string;
  transmission: string;
  seats: number;
  doors: number;
  mileage: number;
  status: string;
  imageUrl: string | null;
  description: string | null;
  category: VehicleCategory;
}

export interface Agency {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  ice: string;
  ifNumber: string;
  patente: string;
  rc: string;
  logoUrl: string | null;
  tvaRate: number;
}

export interface PublicClient {
  id: string;
  type: string;
  firstName: string;
  lastName: string;
  cin?: string | null;
  passportNumber?: string | null;
  phone: string;
  email?: string | null;
  address?: string | null;
  city?: string | null;
  licenseNumber?: string | null;
  licenseExpiryDate?: Date | string | null;
  licenseCountry?: string | null;
  nationality?: string | null;
  kycStatus: string;
}

export interface PublicReservation {
  id: string;
  reference: string;
  vehicleId: string;
  clientId: string;
  startDate: Date | string;
  endDate: Date | string;
  dailyPriceHT: number;
  days: number;
  subtotalHT: number;
  tvaRate: number;
  tvaAmount: number;
  totalTTC: number;
  depositAmount: number;
  status: string;
  paymentStatus: string;
  options: string | null;
  pickupLocation: string | null;
  dropoffLocation: string | null;
  createdAt: Date | string;
  vehicle?: PublicVehicle | null;
  client?: PublicClient | null;
}

export interface BookingInput {
  vehicleId: string;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  cin?: string;
  passportNumber?: string;
  licenseNumber?: string;
  licenseCountry?: string;
  nationality?: string;
  address?: string;
  city?: string;
  options?: string | null;
  message?: string;
}

export interface PricingResult {
  days: number;
  dailyPriceHT: number;
  subtotalHT: number;
  optionsHT: number;
  totalHT: number;
  tvaRate: number;
  tvaAmount: number;
  totalTTC: number;
  depositAmount: number;
}

export interface OptionDetail {
  id: string;
  label: string;
  pricePerDayHT: number;
  days: number;
  totalHT: number;
}
