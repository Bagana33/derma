import React from "react"
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Sparkles, Sun, Droplet, Syringe, Heart, Zap, Flame, Target } from 'lucide-react';
import { services, categories, formatPrice } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Үйлчилгээ | DermaLux Clinic',
  description: 'DermaLux Clinic-ийн арьс эмчилгээ, гоо сайхны үйлчилгээ, лазер эмчилгээний бүрэн жагсаалт.',
};

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  sun: Sun,
  droplet: Droplet,
  syringe: Syringe,
  heart: Heart,
  zap: Zap,
  flame: Flame,
  target: Target,
};

export default function ServicesPage() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
              Үйлчилгээ
            </span>
            <h1 className="mb-4 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Манай үйлчилгээнүүд
            </h1>
            <p className="text-lg text-muted-foreground">
              Орчин үеийн технологи, туршлагатай эмч нарын хамтаар таны арьсны бүх асуудлыг шийднэ.
            </p>
          </div>
        </div>
      </section>

      {/* Services by Category */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {categories.map((category) => {
            const categoryServices = services.filter((s) => s.category === category.id);
            return (
              <div key={category.id} id={category.id} className="mb-16 last:mb-0 scroll-mt-24">
                <div className="mb-8 flex items-center gap-4">
                  <h2 className="text-2xl font-bold text-foreground">{category.name}</h2>
                  <span className="text-sm text-muted-foreground">/ {category.nameEn}</span>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryServices.map((service) => {
                    const Icon = iconMap[service.icon] || Sparkles;
                    return (
                      <Card
                        key={service.id}
                        className="group relative overflow-hidden border-border/50 transition-all hover:border-primary/50 hover:shadow-lg"
                      >
                        <CardHeader className="pb-4">
                          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                            <Icon className="h-7 w-7 text-primary" />
                          </div>
                          <CardTitle className="text-xl">{service.name}</CardTitle>
                          <CardDescription className="text-sm text-muted-foreground">
                            {service.nameEn}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                          <div className="flex items-center justify-between border-t border-border pt-4">
                            <div>
                              <p className="text-2xl font-bold text-primary">
                                {formatPrice(service.price)}
                                {service.priceNote && (
                                  <span className="text-sm">{service.priceNote}</span>
                                )}
                              </p>
                              <p className="text-xs text-muted-foreground">{service.duration}</p>
                            </div>
                            <Button asChild size="sm">
                              <Link href={`/booking?service=${service.id}`}>
                                Захиалах
                                <ArrowRight className="ml-1 h-3 w-3" />
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-2xl font-bold text-foreground">Ямар үйлчилгээ авахаа мэдэхгүй байна уу?</h2>
          <p className="mb-6 text-muted-foreground">
            Манай эмч нартай зөвлөлдөж, таны арьсанд тохирсон эмчилгээг сонгоорой.
          </p>
          <Button size="lg" asChild>
            <Link href="/booking">
              Үнэгүй зөвлөгөө авах
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
