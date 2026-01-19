import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Award, Users, Target, Heart, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Бидний тухай | DermaLux Clinic',
  description: 'DermaLux Clinic-ийн түүх, алсын хараа, эрхэм зорилго.',
};

const milestones = [
  { year: '2009', title: 'Байгуулагдсан', description: 'DermaLux Clinic үүсгэн байгуулагдав' },
  { year: '2012', title: 'Лазер төв', description: 'Монголд анхны лазер эмчилгээний төв' },
  { year: '2016', title: 'Шинэ байр', description: 'Орчин үеийн шинэ барилгад шилжив' },
  { year: '2020', title: '10,000+ үйлчлүүлэгч', description: 'Сэтгэл ханамжтай үйлчлүүлэгчид' },
  { year: '2024', title: 'Технологийн шинэчлэл', description: 'Хамгийн сүүлийн үеийн төхөөрөмжүүд' },
];

const values = [
  {
    icon: Shield,
    title: 'Аюулгүй байдал',
    description: 'Үйлчлүүлэгчийн эрүүл мэнд, аюулгүй байдлыг нэн тэргүүнд тавина.',
  },
  {
    icon: Award,
    title: 'Чанар',
    description: 'Зөвхөн баталгаажсан бүтээгдэхүүн, технологи ашиглана.',
  },
  {
    icon: Heart,
    title: 'Анхаарал халамж',
    description: 'Үйлчлүүлэгч бүрт хувийн анхаарал халамж үзүүлнэ.',
  },
  {
    icon: Sparkles,
    title: 'Инноваци',
    description: 'Шинэ технологи, арга барилыг байнга нэвтрүүлнэ.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
                Бидний тухай
              </span>
              <h1 className="mb-6 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Эрүүл арьс, Итгэлтэй гоо сайхан
              </h1>
              <p className="mb-6 text-lg text-muted-foreground">
                DermaLux Clinic нь 2009 онд байгуулагдсан Монголын арьс судлал, гоо заслын тэргүүлэгч клиник юм. 
                Бид орчин үеийн технологи, олон улсад мэргэшсэн эмч нарын хамт үйлчлүүлэгчдийнхээ 
                арьсны эрүүл мэнд, гоо сайханд хөрөнгө оруулдаг.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="/booking">
                    Цаг захиалах
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/doctors">Эмч нартай танилцах</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/about-clinic.jpg"
                  alt="DermaLux Clinic"
                  width={600}
                  height={450}
                  className="aspect-[4/3] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-xl border border-border bg-card p-4 shadow-lg">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Жилийн туршлага</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Эрхэм зорилго</h2>
              <p className="text-muted-foreground">
                Монголын хүн бүрт дэлхийн түвшний арьс эмчилгээ, гоо заслын үйлчилгээг хүргэж, 
                тэдний итгэл үнэмшил, гоо сайханыг дэмжих.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Алсын хараа</h2>
              <p className="text-muted-foreground">
                Монголын хамгийн найдвартай, чанартай арьс эмчилгээ, гоо заслын төв болж, 
                бүс нутгийн тэргүүлэгч байгууллага болох.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-bold text-foreground">Манай үнэт зүйлс</h2>
            <p className="text-muted-foreground">Бидний ажлын үндсэн зарчмууд</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-bold text-foreground">Манай түүх</h2>
            <p className="text-muted-foreground">2009 оноос хойших аялал</p>
          </div>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 top-0 hidden h-full w-0.5 bg-border md:left-1/2 md:block" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-center gap-8 md:gap-0 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ${
                      index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                    }`}
                  >
                    <div className="rounded-xl border border-border bg-card p-6">
                      <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                        {milestone.year}
                      </span>
                      <h3 className="mb-1 font-semibold text-foreground">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-4 flex h-4 w-4 items-center justify-center rounded-full bg-primary md:left-1/2 md:-translate-x-1/2">
                    <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                  </div>

                  {/* Empty space for alignment */}
                  <div className="hidden flex-1 md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-border bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-4xl font-bold text-primary-foreground">15+</p>
              <p className="mt-1 text-primary-foreground/70">Жилийн туршлага</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground">10,000+</p>
              <p className="mt-1 text-primary-foreground/70">Сэтгэл ханамжтай үйлчлүүлэгч</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground">3</p>
              <p className="mt-1 text-primary-foreground/70">Мэргэшсэн эмч</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground">8+</p>
              <p className="mt-1 text-primary-foreground/70">Үйлчилгээний төрөл</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
