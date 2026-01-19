import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, GraduationCap, Clock, Award } from 'lucide-react';
import { doctors } from '@/lib/data';

const doctorImages: Record<string, string> = {
  'd1': '/images/doctor-1.jpg',
  'd2': '/images/doctor-2.jpg',
  'd3': '/images/doctor-3.jpg',
};

export const metadata: Metadata = {
  title: 'Эмч нар | DermaLux Clinic',
  description: 'DermaLux Clinic-ийн туршлагатай эмч нар. Олон улсад мэргэшсэн мэргэжилтнүүд.',
};

export default function DoctorsPage() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
              Манай баг
            </span>
            <h1 className="mb-4 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Туршлагатай эмч нар
            </h1>
            <p className="text-lg text-muted-foreground">
              Олон улсад мэргэшсэн, 10+ жилийн туршлагатай мэргэжилтнүүд таныг хүлээж байна.
            </p>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="group overflow-hidden border-border/50 transition-all hover:border-primary/50 hover:shadow-lg">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={doctorImages[doctor.id] || '/images/doctor-1.jpg'}
                    alt={doctor.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                      {doctor.title}
                    </span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h2 className="mb-1 text-xl font-bold text-foreground">{doctor.name}</h2>
                  <p className="mb-4 text-sm text-primary">{doctor.specialty}</p>
                  <p className="mb-6 text-sm text-muted-foreground">{doctor.bio}</p>

                  <div className="space-y-3 border-t border-border pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Туршлага</p>
                        <p className="text-sm font-medium text-foreground">{doctor.experience}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                        <GraduationCap className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Боловсрол</p>
                        <p className="text-sm font-medium text-foreground">{doctor.education}</p>
                      </div>
                    </div>
                  </div>

                  <Button className="mt-6 w-full" asChild>
                    <Link href={`/booking?doctor=${doctor.id}`}>
                      Цаг захиалах
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Award className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">
              Олон улсын гэрчилгээтэй
            </h2>
            <p className="mb-8 text-muted-foreground">
              Манай эмч нар Солонгос, Япон, Сингапур зэрэг улсуудад мэргэшсэн,
              олон улсын гоо заслын холбооны гишүүд юм.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="rounded-full bg-card px-6 py-2 text-sm font-medium text-muted-foreground shadow-sm">
                АШУИС
              </div>
              <div className="rounded-full bg-card px-6 py-2 text-sm font-medium text-muted-foreground shadow-sm">
                Seoul National University
              </div>
              <div className="rounded-full bg-card px-6 py-2 text-sm font-medium text-muted-foreground shadow-sm">
                Tokyo University
              </div>
              <div className="rounded-full bg-card px-6 py-2 text-sm font-medium text-muted-foreground shadow-sm">
                Singapore Training
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
