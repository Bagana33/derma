import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Check, Star } from 'lucide-react';
import { services, packages, categories, formatPrice } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Үнэ | DermaLux Clinic',
  description: 'DermaLux Clinic-ийн үйлчилгээний үнийн мэдээлэл, багц үнэ.',
};

export default function PricingPage() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
              Үнийн мэдээлэл
            </span>
            <h1 className="mb-4 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Ил тод үнэ
            </h1>
            <p className="text-lg text-muted-foreground">
              Бүх үйлчилгээний үнэ ил тод. Нэмэлт төлбөр байхгүй.
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-bold text-foreground">Хөнгөлөлттэй багцууд</h2>
            <p className="text-muted-foreground">
              Багц үйлчилгээгээр илүү хэмнэлттэй үнээр авах боломжтой.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
            {packages.map((pkg) => (
              <Card
                key={pkg.id}
                className={`relative overflow-hidden ${
                  pkg.popular
                    ? 'border-primary shadow-lg ring-1 ring-primary'
                    : 'border-border'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-primary px-3 py-1">
                    <Star className="h-3 w-3 fill-primary-foreground text-primary-foreground" />
                    <span className="text-xs font-medium text-primary-foreground">Хамгийн түгээмэл</span>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <CardDescription>
                    <span className="text-4xl font-bold text-foreground">{formatPrice(pkg.price)}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={pkg.popular ? 'default' : 'outline'} asChild>
                    <Link href={`/booking?package=${pkg.id}`}>
                      Багц захиалах
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Price List */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-bold text-foreground">Үйлчилгээний үнэ</h2>
            <p className="text-muted-foreground">
              Дангаар авах үйлчилгээний үнийн жагсаалт
            </p>
          </div>

          <div className="space-y-12">
            {categories.map((category) => {
              const categoryServices = services.filter((s) => s.category === category.id);
              return (
                <div key={category.id}>
                  <h3 className="mb-6 text-lg font-semibold text-foreground">{category.name}</h3>
                  <div className="overflow-hidden rounded-xl border border-border bg-card">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border bg-muted/50">
                          <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                            Үйлчилгээ
                          </th>
                          <th className="hidden px-6 py-4 text-left text-sm font-medium text-muted-foreground sm:table-cell">
                            Хугацаа
                          </th>
                          <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                            Үнэ
                          </th>
                          <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                            <span className="sr-only">Үйлдэл</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {categoryServices.map((service) => (
                          <tr key={service.id} className="hover:bg-muted/30">
                            <td className="px-6 py-4">
                              <div>
                                <p className="font-medium text-foreground">{service.name}</p>
                                <p className="text-sm text-muted-foreground">{service.description}</p>
                              </div>
                            </td>
                            <td className="hidden px-6 py-4 text-sm text-muted-foreground sm:table-cell">
                              {service.duration}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span className="font-semibold text-primary">
                                {formatPrice(service.price)}
                                {service.priceNote}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/booking?service=${service.id}`}>
                                  Захиалах
                                </Link>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-muted/50 p-6">
            <h3 className="mb-4 font-semibold text-foreground">Анхааруулга</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Үнэ нь эмчилгээний төрөл, хэмжээнээс хамаарч өөрчлөгдөж болно.</li>
              <li>• Анхны зөвлөгөө үнэгүй.</li>
              <li>• Багц үйлчилгээг хуваан авах боломжтой.</li>
              <li>• Картаар болон бэлнээр төлбөр төлөх боломжтой.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
