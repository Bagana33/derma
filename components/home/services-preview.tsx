import React from "react"
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Sparkles, Sun, Droplet, Syringe, Heart, Zap, Flame, Target } from 'lucide-react';
import { services, formatPrice, categories } from '@/lib/data';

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

export function ServicesPreview() {
  return (
    <section className="bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
            Манай үйлчилгээ
          </span>
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Мэргэжлийн арьс эмчилгээ
          </h2>
          <p className="text-lg text-muted-foreground">
            Орчин үеийн технологи, туршлагатай эмч нарын хамтаар таны арьсны бүх асуудлыг шийднэ.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/services#${category.id}`}
              className="rounded-full border border-border bg-background px-5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {category.name}
            </Link>
          ))}
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 8).map((service) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden border-border/50 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <CardHeader className="pb-4">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <CardDescription className="line-clamp-2 text-sm">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl font-bold text-primary">
                        {formatPrice(service.price)}
                        {service.priceNote && (
                          <span className="text-sm">{service.priceNote}</span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">{service.duration}</p>
                    </div>
                    <Link
                      href={`/booking?service=${service.id}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      aria-label={`${service.name} захиалах`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">
              Бүх үйлчилгээ үзэх
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
