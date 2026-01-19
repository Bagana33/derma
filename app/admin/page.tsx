'use client';

import useSWR from 'swr';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { services, doctors } from '@/lib/data';
import type { Booking } from '@/lib/data';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function AdminDashboardPage() {
  const { data: bookings = [] } = useSWR<Booking[]>('/api/bookings', fetcher, {
    refreshInterval: 5000,
  });

  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const todayBookings = bookings.filter((b) => {
    const today = new Date().toISOString().split('T')[0];
    return b.date === today && b.status !== 'cancelled';
  });

  const stats = [
    {
      title: 'Нийт захиалга',
      value: bookings.length,
      icon: Calendar,
      description: 'Бүртгэгдсэн захиалга',
    },
    {
      title: 'Хүлээгдэж буй',
      value: pendingBookings.length,
      icon: Clock,
      description: 'Баталгаажуулах шаардлагатай',
    },
    {
      title: 'Баталгаажсан',
      value: confirmedBookings.length,
      icon: TrendingUp,
      description: 'Амжилттай захиалга',
    },
    {
      title: 'Өнөөдөр',
      value: todayBookings.length,
      icon: Users,
      description: 'Өнөөдрийн захиалга',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Хянах самбар</h1>
        <p className="text-muted-foreground">DermaLux Clinic-ийн захиалгын систем</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Сүүлийн захиалгууд</CardTitle>
            <CardDescription>Хамгийн сүүлд бүртгэгдсэн захиалгууд</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/bookings">
              Бүгдийг үзэх
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {bookings.length === 0 ? (
            <div className="py-8 text-center">
              <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">Одоогоор захиалга байхгүй байна</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Үйлчлүүлэгч
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Үйлчилгээ
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Огноо
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Төлөв
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {bookings.slice(0, 5).map((booking) => {
                    const service = services.find((s) => s.id === booking.serviceId);
                    return (
                      <tr key={booking.id}>
                        <td className="py-3">
                          <p className="font-medium text-foreground">{booking.customerName}</p>
                          <p className="text-sm text-muted-foreground">{booking.customerPhone}</p>
                        </td>
                        <td className="py-3 text-sm text-muted-foreground">
                          {service?.name || booking.serviceId}
                        </td>
                        <td className="py-3 text-sm text-muted-foreground">
                          {booking.date} {booking.time}
                        </td>
                        <td className="py-3">
                          <span
                            className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                              booking.status === 'confirmed'
                                ? 'bg-green-100 text-green-700'
                                : booking.status === 'cancelled'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {booking.status === 'confirmed'
                              ? 'Баталгаажсан'
                              : booking.status === 'cancelled'
                                ? 'Цуцлагдсан'
                                : 'Хүлээгдэж буй'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Үйлчилгээ</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{services.length}</p>
            <p className="text-sm text-muted-foreground">Идэвхтэй үйлчилгээ</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Эмч нар</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{doctors.length}</p>
            <p className="text-sm text-muted-foreground">Бүртгэлтэй эмч</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
