import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BookingForm } from '@/components/booking/booking-form';

export const metadata: Metadata = {
  title: 'Цаг захиалах | DermaLux Clinic',
  description: 'DermaLux Clinic-д цаг захиалах. Онлайнаар хялбар, хурдан.',
};

export default function BookingPage() {
  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
            Цаг захиалга
          </span>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Цаг захиалах
          </h1>
          <p className="text-muted-foreground">
            Үйлчилгээ сонгож, тохиромжтой цагаа захиалаарай.
          </p>
        </div>

        <Suspense fallback={<div className="text-center">Уншиж байна...</div>}>
          <BookingForm />
        </Suspense>
      </div>
    </div>
  );
}
