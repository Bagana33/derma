import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">D</span>
              </div>
              <div>
                <span className="text-lg font-semibold text-foreground">DermaLux</span>
                <span className="ml-1 text-sm text-muted-foreground">Clinic</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Эрүүл арьс, Итгэлтэй гоо сайхан. Монголын шилдэг арьс эмчилгээ, гоо сайхны клиник.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Холбоосууд</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-foreground">
                  Үйлчилгээ
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
                  Үнийн мэдээлэл
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="text-sm text-muted-foreground hover:text-foreground">
                  Эмч нар
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-sm text-muted-foreground hover:text-foreground">
                  Цаг захиалах
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Үйлчилгээ</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services#skin" className="text-sm text-muted-foreground hover:text-foreground">
                  Арьс эмчилгээ
                </Link>
              </li>
              <li>
                <Link href="/services#beauty" className="text-sm text-muted-foreground hover:text-foreground">
                  Гоо сайхны үйлчилгээ
                </Link>
              </li>
              <li>
                <Link href="/services#laser" className="text-sm text-muted-foreground hover:text-foreground">
                  Лазер эмчилгээ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Холбоо барих</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Энх тайвны өргөн чөлөө 15
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="tel:+97677001234" className="text-sm text-muted-foreground hover:text-foreground">
                  7700-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="mailto:info@dermalux.mn" className="text-sm text-muted-foreground hover:text-foreground">
                  info@dermalux.mn
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Даваа - Баасан: 09:00 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} DermaLux Clinic. Бүх эрх хуулиар хамгаалагдсан.
          </p>
        </div>
      </div>
    </footer>
  );
}
