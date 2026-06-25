export type FuelType = 'petrol' | 'diesel' | 'ev' | 'hybrid' | 'cng';
export type Transmission = 'manual' | 'automatic';
export type CarStatus = 'pending' | 'approved' | 'rejected' | 'unlisted';

export interface Car {
  id: string;
  ownerId: string;
  make: string;
  model: string;
  year: number;
  fuelType: FuelType;
  transmission: Transmission;
  seats: number;
  pricePerDay: number;
  pricePerHour: number | null;
  city: string;
  state: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  photos: string[];
  description: string;
  status: CarStatus;
  features: string[];
  createdAt: Date;
  updatedAt: Date;
}
