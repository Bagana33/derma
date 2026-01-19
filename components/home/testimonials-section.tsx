'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Сарангэрэл Б.',
    role: 'Үйлчлүүлэгч',
    content: 'DermaLux Clinic-д 2 жил үйлчлүүлж байна. Батга эмчилгээний үр дүнд маш их сэтгэл хангалуун байна. Эмч нар маш мэргэжлийн түвшинд үйлчилдэг.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Болормаа Д.',
    role: 'Үйлчлүүлэгч',
    content: 'Лазер үс арилгах эмчилгээ хийлгэсэн. Үр дүн гайхалтай, өвдөлт бараг мэдрэгдэхгүй. Клиникийн орчин маш цэвэр тохилог байсан.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Энхжаргал О.',
    role: 'Үйлчлүүлэгч',
    content: 'Anti-aging эмчилгээний багц авсан. Арьс маш сайн сэргэж, залуужсан мэт болсон. Хүн бүрт санал болгоно!',
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative overflow-hidden bg-primary/5 py-20 sm:py-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/testimonial-bg.jpg"
          alt=""
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
            Сэтгэгдэл
          </span>
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Үйлчлүүлэгчдийн сэтгэгдэл
          </h2>
          <p className="text-lg text-muted-foreground">
            5000+ сэтгэл ханамжтай үйлчлүүлэгчдийн нэг болоорой
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="mx-auto max-w-4xl">
          <Card className="border-0 bg-card/80 shadow-xl backdrop-blur-sm">
            <CardContent className="p-8 sm:p-12">
              <div className="mb-6 flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Quote className="h-6 w-6 text-primary" />
                </div>
              </div>

              <div className="mb-6 flex justify-center gap-1">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="mb-8 text-center text-lg leading-relaxed text-foreground sm:text-xl">
                "{testimonials[currentIndex].content}"
              </blockquote>

              <div className="text-center">
                <p className="font-semibold text-foreground">{testimonials[currentIndex].name}</p>
                <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="h-10 w-10 rounded-full bg-transparent"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Өмнөх</span>
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === currentIndex ? 'w-8 bg-primary' : 'bg-primary/30'
                  }`}
                  aria-label={`Сэтгэгдэл ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="h-10 w-10 rounded-full bg-transparent"
            >
              <ChevronRight className="h-5 w-5" />
              <span className="sr-only">Дараах</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
