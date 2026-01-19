import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Холбоо барих | DermaLux Clinic',
  description: 'DermaLux Clinic-тай холбоо барих. Хаяг, утас, и-мэйл.',
};

const contactInfo = [
  {
    icon: MapPin,
    title: 'Хаяг',
    content: 'Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Энх тайвны өргөн чөлөө 15',
    link: 'https://maps.google.com',
    linkText: 'Газрын зураг дээр үзэх',
  },
  {
    icon: Phone,
    title: 'Утас',
    content: '+976 7700-1234',
    link: 'tel:+97677001234',
    linkText: 'Залгах',
  },
  {
    icon: Mail,
    title: 'И-мэйл',
    content: 'info@dermalux.mn',
    link: 'mailto:info@dermalux.mn',
    linkText: 'И-мэйл илгээх',
  },
  {
    icon: Clock,
    title: 'Ажлын цаг',
    content: 'Даваа - Баасан: 09:00 - 18:00\nБямба: 10:00 - 16:00',
    link: null,
    linkText: null,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
              Холбоо барих
            </span>
            <h1 className="mb-4 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Бидэнтэй холбогдоорой
            </h1>
            <p className="text-lg text-muted-foreground">
              Асуух зүйл байвал бидэнтэй холбогдоорой. Бид танд туслахад бэлэн байна.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-foreground">Холбоо барих мэдээлэл</h2>
              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{info.title}</h3>
                      <p className="whitespace-pre-line text-sm text-muted-foreground">{info.content}</p>
                      {info.link && (
                        <a
                          href={info.link}
                          className="mt-1 inline-flex items-center text-sm text-primary hover:underline"
                          target={info.link.startsWith('http') ? '_blank' : undefined}
                          rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {info.linkText}
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 overflow-hidden rounded-xl border border-border">
                <div className="aspect-[16/9] bg-muted">
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <MapPin className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Газрын зураг</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Мессеж илгээх</CardTitle>
                  <CardDescription>
                    Формыг бөглөж илгээнэ үү. Бид танд хариу өгөх болно.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Нэр</Label>
                        <Input id="firstName" placeholder="Нэр" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Овог</Label>
                        <Input id="lastName" placeholder="Овог" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">И-мэйл</Label>
                      <Input id="email" type="email" placeholder="email@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Утас</Label>
                      <Input id="phone" type="tel" placeholder="99001234" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Сэдэв</Label>
                      <Input id="subject" placeholder="Юуны тухай асуух гэсэн бэ?" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Мессеж</Label>
                      <Textarea
                        id="message"
                        placeholder="Таны мессеж..."
                        rows={4}
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Илгээх
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-2xl font-bold text-foreground">
            Шууд цаг захиалах уу?
          </h2>
          <p className="mb-6 text-muted-foreground">
            Онлайнаар цаг захиалж, дугаарлаж хүлээхгүйгээр үйлчлүүлээрэй.
          </p>
          <Button size="lg" asChild>
            <Link href="/booking">
              Цаг захиалах
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
