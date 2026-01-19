import type { Booking } from './data';

// In-memory store for bookings (simulates a database)
let bookings: Booking[] = [];

export function getBookings(): Booking[] {
  return bookings;
}

export function getBookingById(id: string): Booking | undefined {
  return bookings.find((b) => b.id === id);
}

export function createBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking {
  const newBooking: Booking = {
    ...booking,
    id: `booking-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  return newBooking;
}

export function updateBookingStatus(id: string, status: Booking['status']): Booking | null {
  const booking = bookings.find((b) => b.id === id);
  if (booking) {
    booking.status = status;
    return booking;
  }
  return null;
}

export function deleteBooking(id: string): boolean {
  const index = bookings.findIndex((b) => b.id === id);
  if (index !== -1) {
    bookings.splice(index, 1);
    return true;
  }
  return false;
}

export function isTimeSlotAvailable(date: string, time: string, doctorId?: string): boolean {
  return !bookings.some(
    (b) =>
      b.date === date &&
      b.time === time &&
      b.status !== 'cancelled' &&
      (!doctorId || b.doctorId === doctorId)
  );
}

export function getBookedSlots(date: string, doctorId?: string): string[] {
  return bookings
    .filter(
      (b) =>
        b.date === date &&
        b.status !== 'cancelled' &&
        (!doctorId || b.doctorId === doctorId)
    )
    .map((b) => b.time);
}
