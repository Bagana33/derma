import { NextResponse } from 'next/server';
import { getBookedSlots } from '@/lib/booking-store';
import { timeSlots } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  const doctorId = searchParams.get('doctorId');

  if (!date) {
    return NextResponse.json({ error: 'Date is required' }, { status: 400 });
  }

  const bookedSlots = getBookedSlots(date, doctorId || undefined);
  const availableSlots = timeSlots.filter((slot) => !bookedSlots.includes(slot));

  return NextResponse.json({
    date,
    bookedSlots,
    availableSlots,
    allSlots: timeSlots,
  });
}
