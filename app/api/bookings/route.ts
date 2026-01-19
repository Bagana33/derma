import { NextResponse } from 'next/server';
import { getBookings, createBooking, isTimeSlotAvailable } from '@/lib/booking-store';

export async function GET() {
  const bookings = getBookings();
  return NextResponse.json(bookings);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { serviceId, doctorId, date, time, customerName, customerPhone, customerEmail } = body;

    // Validation
    if (!serviceId || !date || !time || !customerName || !customerPhone) {
      return NextResponse.json(
        { error: 'Бүх талбарыг бөглөнө үү' },
        { status: 400 }
      );
    }

    // Check if slot is available
    if (!isTimeSlotAvailable(date, time, doctorId)) {
      return NextResponse.json(
        { error: 'Энэ цаг аль хэдийн захиалагдсан байна' },
        { status: 409 }
      );
    }

    // Create booking
    const booking = createBooking({
      serviceId,
      doctorId,
      date,
      time,
      customerName,
      customerPhone,
      customerEmail,
    });

    return NextResponse.json(booking, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Алдаа гарлаа. Дахин оролдоно уу.' },
      { status: 500 }
    );
  }
}
