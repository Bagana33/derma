import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';

export function CTASection() {
  return (
    <section className="bg-primary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-pretty text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Таны арьсны гоо сайханд бид хөрөнгө оруулъя
          </h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Анхны зөвлөгөө үнэгүй! Манай мэргэжилтэн эмч нартай уулзаж, 
            таны арьсны байдлыг үнэлүүлээрэй.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link href="/booking">
                Цаг захиалах
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="tel:+97677001234">
                <Phone className="mr-2 h-4 w-4" />
                7700-1234
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
