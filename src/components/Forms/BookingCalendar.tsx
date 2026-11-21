import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Calendar as CalendarIcon, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const BookingCalendar = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const WEEKDAY_TIMES = [
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"
  ];
  const SATURDAY_TIMES = [
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00"
  ];
  const SUNDAY_TIMES = [
    "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00"
  ];

  const getAvailableTimes = (d: Date) => {
    const day = d.getDay();
    if (day === 6) return SATURDAY_TIMES;
    if (day === 0) return SUNDAY_TIMES;
    return WEEKDAY_TIMES;
  };

  const availableTimes = date ? getAvailableTimes(date) : WEEKDAY_TIMES;

  const handleDateSelect = (newDate: Date | undefined) => {
    setDate(newDate);
    if (newDate && selectedTime && !getAvailableTimes(newDate).includes(selectedTime)) {
      setSelectedTime(null);
    }
  };

  const handleBooking = () => {
    if (date && selectedTime) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      window.location.href = `/kontakt?date=${y}-${m}-${d}&time=${selectedTime}`;
    }
  };

  return (
    <Card className="p-6 bg-white/10 backdrop-blur-md border-white/30 graffiti-border">
      <div className="flex items-center space-x-2 mb-4">
        <CalendarIcon className="h-5 w-5 text-primary" />
        <h3 className="text-xl font-heading font-semibold text-white">Zarezerwuj sesję</h3>
      </div>
      
      <Calendar
        mode="single"
        selected={date}
        onSelect={handleDateSelect}
        disabled={(date) => date < new Date()}
        className={cn("rounded-md border-2 border-white/20 p-3 pointer-events-auto bg-black/20")}
        classNames={{
          months: "text-white",
          month: "space-y-4",
          caption: "text-white",
          caption_label: "text-sm font-medium text-white font-heading",
          nav_button: "h-7 w-7 bg-white/20 hover:bg-primary text-white border border-white/30",
          table: "w-full border-collapse",
          head_row: "flex",
          head_cell: "text-white/90 rounded-md w-9 font-normal text-[0.8rem] font-body",
          row: "flex w-full mt-2",
          cell: "text-center text-sm p-0 relative",
          day: cn(
            "h-9 w-9 p-0 font-normal text-white bg-black/30 hover:bg-primary hover:text-white rounded-md transition-colors border border-white/10",
            "aria-selected:bg-primary aria-selected:text-white aria-selected:border-white"
          ),
          day_selected: "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white border-white font-bold",
          day_today: "bg-white/20 text-white border-white/30",
          day_disabled: "text-white/20 opacity-30 bg-transparent",
        }}
      />

      {date && (
        <div className="mt-4">
          <div className="flex items-center space-x-2 mb-3">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-white font-heading">Wybierz godzinę</span>
          </div>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {availableTimes.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                size="sm"
                className={cn(
                  "text-xs font-body",
                  selectedTime === time 
                    ? "bg-primary text-white border-white" 
                    : "bg-white/10 text-white border-white/30 hover:bg-primary/80 hover:text-white hover:border-white"
                )}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </Button>
            ))}
          </div>
        </div>
      )}

      {date && selectedTime && (
        <Button 
          onClick={handleBooking}
          className="w-full mt-4 bg-primary hover:bg-primary/90 text-white font-semibold graffiti-border font-heading"
        >
          Potwierdź rezerwację
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </Card>
  );
};

export default BookingCalendar;
