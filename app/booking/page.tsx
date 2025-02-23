'use client';

import { useState } from 'react';
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Loader2 } from 'lucide-react';

const timeSlots = [
  "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"
];

const consultationTypes = [
  {
    id: "online",
    title: "Онлайн-консультация",
    description: "60 минут консультации через Zoom",
    price: "5000 ₽"
  },
  {
    id: "onsite",
    title: "Выезд на объект",
    description: "Встреча на объекте, обсуждение проекта",
    price: "10000 ₽"
  }
];

export default function BookingPage() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBooking = async () => {
    if (!date || !time || !type) {
      toast.error("Пожалуйста, выберите все параметры встречи");
      return;
    }

    try {
      setIsSubmitting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success("Встреча успешно забронирована! Мы отправили подтверждение на ваш email.");
      
      // Reset form
      setDate(undefined);
      setTime("");
      setType("");
    } catch (error) {
      toast.error("Произошла ошибка при бронировании. Пожалуйста, попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Disable past dates
  const disabledDays = {
    before: new Date(),
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Забронировать консультацию</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Выберите тип консультации</h2>
            <div className="space-y-4">
              {consultationTypes.map((consultation) => (
                <Card 
                  key={consultation.id}
                  className={`cursor-pointer transition-colors hover:border-primary/50 ${
                    type === consultation.id ? 'border-primary' : ''
                  }`}
                  onClick={() => setType(consultation.id)}
                >
                  <CardHeader>
                    <CardTitle>{consultation.title}</CardTitle>
                    <CardDescription>{consultation.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold">{consultation.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Выберите дату и время</h2>
            <Card>
              <CardContent className="pt-6">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={disabledDays}
                  className="mb-4"
                />
                <Select value={time} onValueChange={setTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите время" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button 
                  className="w-full mt-4" 
                  onClick={handleBooking}
                  disabled={!date || !time || !type || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Бронирование...
                    </>
                  ) : (
                    'Забронировать'
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}