export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'cancelled' | 'active' | 'completed';

export interface Booking {
  id: string;
  carId: string;
  customerId: string;
  ownerId: string;
  startDate: Date;
  endDate: Date;
  totalAmount: number;
  status: BookingStatus;
  pickupLocation: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}
