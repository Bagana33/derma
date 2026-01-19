import { Shield, Clock, Award, Microscope } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Аюулгүй эмчилгээ',
    description: 'FDA батлагдсан төхөөрөмж, бүтээгдэхүүн ашиглан 100% аюулгүй эмчилгээ үзүүлнэ.',
  },
  {
    icon: Award,
    title: 'Туршлагатай эмч нар',
    description: 'Олон улсад мэргэшсэн, 10+ жилийн туршлагатай эмч нарын баг.',
  },
  {
    icon: Microscope,
    title: 'Орчин үеийн технологи',
    description: 'Дэлхийн шилдэг лазер, арьс эмчилгээний төхөөрөмжүүд.',
  },
  {
    icon: Clock,
    title: 'Тохиромжтой цаг',
    description: 'Таны цагийн хуваарьт тохирсон уян хатан цаг товлох боломж.',
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div>
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
              Яагаад биднийг сонгох вэ?
            </span>
            <h2 className="mb-6 text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Таны арьсны эрүүл мэндийг бид хамгаална
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              DermaLux Clinic нь 2009 онд байгуулагдсан цагаасаа хойш Монголын арьс судлал, 
              гоо заслын салбарт тэргүүлэгч байр суурийг эзэлж байна. Бид үйлчлүүлэгчдийнхээ 
              арьсны эрүүл мэнд, гоо сайханд анхаарч, шилдэг чанарын үйлчилгээ үзүүлдэг.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl bg-muted">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5" />
            </div>

            {/* Stats Card */}
            <div className="absolute -bottom-6 -left-6 rounded-xl border border-border bg-card p-6 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">15+</p>
                  <p className="text-sm text-muted-foreground">Жилийн туршлага</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">5000+</p>
                  <p className="text-sm text-muted-foreground">Сэтгэл ханамж</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
