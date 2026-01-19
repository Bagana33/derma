import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Award, Users, Star } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-sm font-medium text-primary">Шинэ үеийн арьс эмчилгээ</span>
            </div>

            <h1 className="mb-6 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Эрүүл арьс,{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Итгэлтэй</span>{' '}
              гоо сайхан
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              DermaLux Clinic нь Монголын арьс судлал, гоо заслын тэргүүлэгч клиник. 
              Орчин үеийн технологи, туршлагатай эмч нартай хамтран таны арьсны эрүүл мэнд, 
              гоо сайхныг хамгаална.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button size="lg" className="shadow-lg shadow-primary/25" asChild>
                <Link href="/booking">
                  Цаг захиалах
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/services">Үйлчилгээ үзэх</Link>
              </Button>
            </div>

            {/* Rating */}
            <div className="mt-8 flex items-center gap-4 rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="h-8 w-px bg-border" />
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">4.9/5</span> үнэлгээтэй (500+ сэтгэгдэл)
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div className="text-center sm:text-left">
                <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 sm:mx-0">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">5000+</p>
                <p className="text-xs text-muted-foreground">Сэтгэл ханамж</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 sm:mx-0">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">15+</p>
                <p className="text-xs text-muted-foreground">Жилийн туршлага</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 sm:mx-0">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">100%</p>
                <p className="text-xs text-muted-foreground">Баталгаатай</p>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src="/images/hero-1.jpg"
                    alt="Арьс арчилгааны эмчилгээ"
                    width={400}
                    height={500}
                    className="aspect-[4/5] object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="/images/hero-2.jpg"
                    alt="Орчин үеийн клиник"
                    width={400}
                    height={400}
                    className="aspect-square object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="/images/hero-3.jpg"
                    alt="Мэргэжлийн эмчилгээ"
                    width={400}
                    height={400}
                    className="aspect-square object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src="/images/hero-4.jpg"
                    alt="Арьс арчилгааны бүтээгдэхүүн"
                    width={400}
                    height={500}
                    className="aspect-[4/5] object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <Image
                    src="/images/doctor-1.jpg"
                    alt="Эмч"
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full border-2 border-card object-cover"
                  />
                  <Image
                    src="/images/doctor-2.jpg"
                    alt="Эмч"
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full border-2 border-card object-cover"
                  />
                  <Image
                    src="/images/doctor-3.jpg"
                    alt="Эмч"
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full border-2 border-card object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">50+ үйлчлүүлэгч</p>
                  <p className="text-xs text-muted-foreground">Энэ 7 хоногт</p>
                </div>
              </div>
            </div>

            {/* Top floating badge */}
            <div className="absolute -right-2 top-4 rounded-lg border border-border bg-card/95 px-4 py-2 shadow-lg backdrop-blur-sm">
              <p className="text-xs font-medium text-primary">Олон улсын гэрчилгээтэй</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
