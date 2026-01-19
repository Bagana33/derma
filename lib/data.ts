export interface Service {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  price: number;
  priceNote?: string;
  category: string;
  duration: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experience: string;
  education: string;
  image: string;
  bio: string;
}

export interface Package {
  id: string;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
}

export interface Booking {
  id: string;
  serviceId: string;
  doctorId?: string;
  date: string;
  time: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export const services: Service[] = [
  // Арьс эмчилгээ
  {
    id: 'acne-treatment',
    name: 'Батга эмчилгээ',
    nameEn: 'Acne Treatment',
    description: 'Батга, цөцгий эмчилгээний орчин үеийн арга',
    price: 120000,
    category: 'skin',
    duration: '45 мин',
    icon: 'sparkles',
  },
  {
    id: 'pigmentation',
    name: 'Нөсөө толбо эмчилгээ',
    nameEn: 'Pigmentation Treatment',
    description: 'Нөсөө, толбо арилгах, арьсны өнгө тэгшлэх',
    price: 180000,
    category: 'skin',
    duration: '60 мин',
    icon: 'sun',
  },
  {
    id: 'meso-therapy',
    name: 'Арьс сэргээх мезо',
    nameEn: 'Meso Therapy',
    description: 'Арьсны гүнд тэжээл хүргэх мезотерапи',
    price: 220000,
    category: 'skin',
    duration: '50 мин',
    icon: 'droplet',
  },
  // Гоо сайхны үйлчилгээ
  {
    id: 'botox',
    name: 'Botox',
    nameEn: 'Botox Injection',
    description: 'Үрчлээ арилгах ботокс тарилга',
    price: 350000,
    category: 'beauty',
    duration: '30 мин',
    icon: 'syringe',
  },
  {
    id: 'filler',
    name: 'Filler',
    nameEn: 'Dermal Filler',
    description: 'Нүүрний хэлбэржүүлэлт, уруул томруулах',
    price: 450000,
    category: 'beauty',
    duration: '45 мин',
    icon: 'heart',
  },
  {
    id: 'rf-lifting',
    name: 'RF өргөлт',
    nameEn: 'RF Lifting',
    description: 'Радио долгионы арьс чангалах эмчилгээ',
    price: 300000,
    category: 'beauty',
    duration: '60 мин',
    icon: 'zap',
  },
  // Лазер эмчилгээ
  {
    id: 'laser-hair',
    name: 'Үс лазер',
    nameEn: 'Laser Hair Removal',
    description: 'Үс бүрмөсөн арилгах лазер эмчилгээ',
    price: 150000,
    priceNote: '+',
    category: 'laser',
    duration: '30-60 мин',
    icon: 'flame',
  },
  {
    id: 'wart-removal',
    name: 'Сорви арилгах',
    nameEn: 'Wart Removal',
    description: 'Сорви, үү арилгах лазер эмчилгээ',
    price: 250000,
    category: 'laser',
    duration: '20 мин',
    icon: 'target',
  },
];

export const doctors: Doctor[] = [
  {
    id: 'd1',
    name: 'Д-р Болд Ганбат',
    title: 'Эрхлэгч эмч',
    specialty: 'Арьс судлал, Гоо заслын эмчилгээ',
    experience: '15 жил',
    education: 'АШУИС, Сөүлийн Их Сургууль',
    image: '/images/doctor-1.jpg',
    bio: 'Монголын арьс судлалын тэргүүлэгч мэргэжилтэн. Олон улсын гоо заслын академийн гишүүн.',
  },
  {
    id: 'd2',
    name: 'Д-р Саран Батбаяр',
    title: 'Ахлах эмч',
    specialty: 'Лазер эмчилгээ, Anti-aging',
    experience: '10 жил',
    education: 'АШУИС, Токиогийн Их Сургууль',
    image: '/images/doctor-2.jpg',
    bio: 'Лазер эмчилгээний мэргэшсэн эмч. Японд мэргэшсэн туршлагатай.',
  },
  {
    id: 'd3',
    name: 'Д-р Туяа Оргил',
    title: 'Эмч',
    specialty: 'Botox, Filler, Арьс эмчилгээ',
    experience: '8 жил',
    education: 'АШУИС, Сингапурын сургалт',
    image: '/images/doctor-3.jpg',
    bio: 'Гоо заслын тарилгын эмчилгээний мэргэжилтэн. Сингапурт мэргэшсэн.',
  },
];

export const packages: Package[] = [
  {
    id: 'starter',
    name: 'Starter Pack',
    price: 499000,
    features: [
      'Арьсны шинжилгээ',
      'Батга эмчилгээ 3 удаа',
      'Чийгшүүлэх арчилгаа',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Pack',
    price: 1200000,
    features: [
      'Бүрэн арьсны оношилгоо',
      'Лазер эмчилгээ 3 удаа',
      'Anti-aging багц',
      'Эмчийн зөвлөгөө',
    ],
    popular: true,
  },
];

export const categories = [
  { id: 'skin', name: 'Арьс эмчилгээ', nameEn: 'Skin Treatment' },
  { id: 'beauty', name: 'Гоо сайхны үйлчилгээ', nameEn: 'Beauty Services' },
  { id: 'laser', name: 'Лазер эмчилгээ', nameEn: 'Laser Treatment' },
];

export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30',
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('mn-MN').format(price) + '₮';
}
