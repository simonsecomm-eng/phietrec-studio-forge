import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Calendar as CalendarIcon, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocation, useSearchParams } from "react-router-dom";
import { nl as nlLocale } from "date-fns/locale";
import { langFromPath } from "@/i18n/paths";
import { getAvailableSlots, isDayBookable, isPastDay, DURATION_OPTIONS, durationFromPackage, canonicalPackage } from "@/lib/openingHours";

const BookingCalendar = () => {
  const nl = langFromPath(useLocation().pathname) === "nl";
  const [searchParams] = useSearchParams();
  const pakiet = searchParams.get("pakiet");
  const [duration, setDuration] = useState<number>(() => durationFromPackage(pakiet));
  const [date, setDate] = useState<Date | undefined>(() => {
    const d = new Date();
    for (let i = 0; i < 14 && !isDayBookable(d, new Date(), duration); i++) d.setDate(d.getDate() + 1);
    return d;
  });
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const availableTimes = date ? getAvailableSlots(date, new Date(), duration) : [];

  const keepTimeIfFits = (d: Date | undefined, mins: number) => {
    if (selectedTime && (!d || !getAvailableSlots(d, new Date(), mins).includes(selectedTime))) setSelectedTime(null);
  };

  const handleDateSelect = (newDate: Date | undefined) => {
    setDate(newDate);
    keepTimeIfFits(newDate, duration);
  };

  const handleDuration = (mins: number) => {
    setDuration(mins);
    keepTimeIfFits(date, mins);
  };

  const handleBooking = () => {
    if (date && selectedTime) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      window.location.href = `${nl ? "/nl/contact" : "/kontakt"}?date=${y}-${m}-${d}&time=${selectedTime}&duration=${duration}${pakiet ? `&pakiet=${encodeURIComponent(canonicalPackage(pakiet))}` : ""}`;
    }
  };

  return (
    <Card className="p-4 sm:p-6 bg-white/10 w-full max-w-full overflow-hidden backdrop-blur-md border-white/30 graffiti-border">
      <div className="flex items-center space-x-2 mb-4">
        <CalendarIcon className="h-5 w-5 text-primary" />
        <h3 className="text-xl font-heading font-semibold text-white">{nl ? "Boek een sessie" : "Zarezerwuj sesję"}</h3>
      </div>
      {nl && <p className="text-sm text-white mb-4 font-body">Kies een dag en tijd. De rest regelen we via het formulier.</p>}
      
      <div className="mb-4">
        <span className="block text-sm font-medium text-white font-heading mb-2">{nl ? "Duur van de sessie" : "Długość sesji"}</span>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {DURATION_OPTIONS.map((mins) => (
            <Button
              key={mins}
              type="button"
              size="sm"
              variant={duration === mins ? "default" : "outline"}
              aria-pressed={duration === mins}
              className={cn("text-sm font-body h-9", duration === mins ? "bg-primary text-white border-white" : "bg-white/10 text-white border-white/30 hover:bg-primary/80 hover:text-white")}
              onClick={() => handleDuration(mins)}
            >
              {String(mins / 60).replace(".", ",")} {nl ? "uur" : "h"}
            </Button>
          ))}
        </div>
      </div>

      <Calendar
        mode="single"
        {...(nl ? { locale: nlLocale, weekStartsOn: 1 as const } : {})}
        selected={date}
        onSelect={handleDateSelect}
        disabled={(d) => isPastDay(d) || !isDayBookable(d, new Date(), duration)}
        className={cn("rounded-md border-2 border-white/20 p-2 sm:p-3 pointer-events-auto bg-black/20 w-full flex justify-center overflow-x-auto")}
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
            <span className="text-sm font-medium text-white font-heading">{nl ? "Kies een tijd" : "Wybierz godzinę"}</span>
          </div>
          {availableTimes.length === 0 && (
            <p className="text-sm text-white/90 font-body">
              {nl
                ? "Een sessie van deze duur past deze dag niet meer vóór sluitingstijd. Kies een andere dag of een kortere sessie."
                : "Sesja o tej długości nie zmieści się tego dnia przed zamknięciem — wybierz inny dzień lub krótszą sesję."}
            </p>
          )}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto overscroll-contain pr-1">
            {availableTimes.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                size="sm"
                className={cn(
                  "text-sm font-body h-10",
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
          {nl ? "Verder naar je aanvraag" : "Potwierdź rezerwację"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </Card>
  );
};

export default BookingCalendar;


