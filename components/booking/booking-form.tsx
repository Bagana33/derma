'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import useSWR from 'swr';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import { services, doctors, formatPrice } from '@/lib/data';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface BookingFormData {
  serviceId: string;
  doctorId: string;
  date: Date | undefined;
  time: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}

export function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookingId, setBookingId] = useState('');

  const [formData, setFormData] = useState<BookingFormData>({
    serviceId: searchParams.get('service') || '',
    doctorId: searchParams.get('doctor') || '',
    date: undefined,
    time: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
  });

  const dateString = formData.date ? formData.date.toISOString().split('T')[0] : '';

  const { data: slotsData } = useSWR(
    dateString ? `/api/bookings/slots?date=${dateString}&doctorId=${formData.doctorId}` : null,
    fetcher
  );

  const selectedService = services.find((s) => s.id === formData.serviceId);

  const handleNext = () => {
    if (step === 1 && !formData.serviceId) {
      setError('Үйлчилгээ сонгоно уу');
      return;
    }
    if (step === 2 && (!formData.date || !formData.time)) {
      setError('Огноо болон цаг сонгоно уу');
      return;
    }
    setError('');
    setStep(step + 1);
  };

  const handleBack = () => {
    setError('');
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!formData.customerName || !formData.customerPhone) {
      setError('Нэр болон утасны дугаар оруулна уу');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          date: dateString,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Алдаа гарлаа');
      }

      setBookingId(data.id);
      setStep(4);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Алдаа гарлаа');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Disable past dates
  const disabledDays = { before: new Date() };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {['Үйлчилгээ', 'Огноо & Цаг', 'Мэдээлэл', 'Баталгаажуулалт'].map((label, index) => (
            <div key={label} className="flex items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${
                  step > index + 1
                    ? 'bg-primary text-primary-foreground'
                    : step === index + 1
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {step > index + 1 ? <Check className="h-5 w-5" /> : index + 1}
              </div>
              <span className="ml-2 hidden text-sm font-medium text-muted-foreground sm:block">
                {label}
              </span>
              {index < 3 && (
                <div
                  className={`mx-4 h-0.5 w-8 sm:w-16 ${
                    step > index + 1 ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Step 1: Service Selection */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Үйлчилгээ сонгох</CardTitle>
            <CardDescription>Авах үйлчилгээгээ сонгоно уу</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Үйлчилгээ *</Label>
              <Select
                value={formData.serviceId}
                onValueChange={(value) => setFormData({ ...formData, serviceId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Үйлчилгээ сонгоно уу" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name} - {formatPrice(service.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Эмч (сонголтоор)</Label>
              <Select
                value={formData.doctorId}
                onValueChange={(value) => setFormData({ ...formData, doctorId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Эмч сонгоно уу" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Ямар ч эмч</SelectItem>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedService && (
              <div className="rounded-lg bg-muted p-4">
                <h4 className="font-medium text-foreground">{selectedService.name}</h4>
                <p className="text-sm text-muted-foreground">{selectedService.description}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(selectedService.price)}
                  </span>
                  <span className="text-sm text-muted-foreground">{selectedService.duration}</span>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4">
              <Button onClick={handleNext}>
                Үргэлжлүүлэх
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Date & Time Selection */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Огноо & Цаг сонгох</CardTitle>
            <CardDescription>Тохиромжтой огноо, цагаа сонгоно уу</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <Label className="mb-2 block">Огноо *</Label>
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => setFormData({ ...formData, date, time: '' })}
                  disabled={disabledDays}
                  className="rounded-md border"
                />
              </div>

              <div>
                <Label className="mb-2 block">Цаг *</Label>
                {formData.date ? (
                  <div className="grid grid-cols-3 gap-2">
                    {slotsData?.allSlots?.map((slot: string) => {
                      const isBooked = slotsData.bookedSlots?.includes(slot);
                      return (
                        <Button
                          key={slot}
                          variant={formData.time === slot ? 'default' : 'outline'}
                          size="sm"
                          disabled={isBooked}
                          onClick={() => setFormData({ ...formData, time: slot })}
                          className={isBooked ? 'opacity-50' : ''}
                        >
                          {slot}
                        </Button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Эхлээд огноо сонгоно уу</p>
                )}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Буцах
              </Button>
              <Button onClick={handleNext}>
                Үргэлжлүүлэх
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Customer Information */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Таны мэдээлэл</CardTitle>
            <CardDescription>Холбоо барих мэдээллээ оруулна уу</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Нэр *</Label>
              <Input
                id="name"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="Таны нэр"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Утасны дугаар *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                placeholder="99001234"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">И-мэйл (сонголтоор)</Label>
              <Input
                id="email"
                type="email"
                value={formData.customerEmail}
                onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                placeholder="email@example.com"
              />
            </div>

            {/* Summary */}
            <div className="mt-6 rounded-lg bg-muted p-4">
              <h4 className="mb-3 font-medium text-foreground">Захиалгын мэдээлэл</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Үйлчилгээ:</span>
                  <span className="font-medium text-foreground">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Огноо:</span>
                  <span className="font-medium text-foreground">
                    {formData.date?.toLocaleDateString('mn-MN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Цаг:</span>
                  <span className="font-medium text-foreground">{formData.time}</span>
                </div>
                {formData.doctorId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Эмч:</span>
                    <span className="font-medium text-foreground">
                      {doctors.find((d) => d.id === formData.doctorId)?.name}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-border pt-2">
                  <span className="text-muted-foreground">Үнэ:</span>
                  <span className="font-bold text-primary">
                    {selectedService && formatPrice(selectedService.price)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Буцах
              </Button>
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Илгээж байна...
                  </>
                ) : (
                  <>
                    Захиалга баталгаажуулах
                    <Check className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Confirmation */}
      {step === 4 && (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-foreground">Захиалга амжилттай!</h2>
            <p className="mb-6 text-muted-foreground">
              Таны захиалга амжилттай бүртгэгдлээ. Удахгүй бид тантай холбогдох болно.
            </p>
            <div className="mb-8 rounded-lg bg-muted p-4 text-left">
              <p className="mb-2 text-sm text-muted-foreground">Захиалгын дугаар:</p>
              <p className="font-mono font-medium text-foreground">{bookingId}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button onClick={() => router.push('/')}>Нүүр хуудас руу буцах</Button>
              <Button
                variant="outline"
                onClick={() => {
                  setStep(1);
                  setFormData({
                    serviceId: '',
                    doctorId: '',
                    date: undefined,
                    time: '',
                    customerName: '',
                    customerPhone: '',
                    customerEmail: '',
                  });
                }}
              >
                Шинэ захиалга үүсгэх
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
