'use client';

import { useState } from 'react';
import useSWR, { mutate } from 'swr';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Search, Check, X, Loader2 } from 'lucide-react';
import { services, doctors } from '@/lib/data';
import type { Booking } from '@/lib/data';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function AdminBookingsPage() {
  const { data: bookings = [], isLoading } = useSWR<Booking[]>('/api/bookings', fetcher, {
    refreshInterval: 5000,
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleStatusChange = async (id: string, newStatus: Booking['status']) => {
    setUpdatingId(id);
    try {
      await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      mutate('/api/bookings');
    } catch (error) {
      console.error('Failed to update booking status:', error);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Энэ захиалгыг устгах уу?')) return;

    setUpdatingId(id);
    try {
      await fetch(`/api/bookings/${id}`, {
        method: 'DELETE',
      });
      mutate('/api/bookings');
    } catch (error) {
      console.error('Failed to delete booking:', error);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customerPhone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Захиалгууд</h1>
        <p className="text-muted-foreground">Бүх захиалгуудыг удирдах</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Нэр эсвэл утасны дугаараар хайх..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Төлөвөөр шүүх" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Бүгд</SelectItem>
                <SelectItem value="pending">Хүлээгдэж буй</SelectItem>
                <SelectItem value="confirmed">Баталгаажсан</SelectItem>
                <SelectItem value="cancelled">Цуцлагдсан</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Захиалгын жагсаалт</CardTitle>
          <CardDescription>
            Нийт {filteredBookings.length} захиалга
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="py-12 text-center">
              <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">Захиалга олдсонгүй</p>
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
                      Эмч
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Огноо & Цаг
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Төлөв
                    </th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                      Үйлдэл
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredBookings.map((booking) => {
                    const service = services.find((s) => s.id === booking.serviceId);
                    const doctor = doctors.find((d) => d.id === booking.doctorId);
                    const isUpdating = updatingId === booking.id;

                    return (
                      <tr key={booking.id} className="hover:bg-muted/50">
                        <td className="py-4">
                          <p className="font-medium text-foreground">{booking.customerName}</p>
                          <p className="text-sm text-muted-foreground">{booking.customerPhone}</p>
                          {booking.customerEmail && (
                            <p className="text-sm text-muted-foreground">{booking.customerEmail}</p>
                          )}
                        </td>
                        <td className="py-4 text-sm text-muted-foreground">
                          {service?.name || booking.serviceId}
                        </td>
                        <td className="py-4 text-sm text-muted-foreground">
                          {doctor?.name || 'Сонгоогүй'}
                        </td>
                        <td className="py-4">
                          <p className="text-sm font-medium text-foreground">{booking.date}</p>
                          <p className="text-sm text-muted-foreground">{booking.time}</p>
                        </td>
                        <td className="py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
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
                        <td className="py-4">
                          <div className="flex items-center justify-end gap-2">
                            {booking.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleStatusChange(booking.id, 'confirmed')}
                                  disabled={isUpdating}
                                  className="h-8 w-8 p-0"
                                >
                                  {isUpdating ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : (
                                    <Check className="h-4 w-4 text-green-600" />
                                  )}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleStatusChange(booking.id, 'cancelled')}
                                  disabled={isUpdating}
                                  className="h-8 w-8 p-0"
                                >
                                  <X className="h-4 w-4 text-red-600" />
                                </Button>
                              </>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDelete(booking.id)}
                              disabled={isUpdating}
                              className="text-destructive hover:text-destructive"
                            >
                              Устгах
                            </Button>
                          </div>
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
    </div>
  );
}
