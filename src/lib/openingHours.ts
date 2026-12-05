// Opening hours — source of truth is the Google Business profile.
// Mon–Thu 18:00–22:00, Fri–Sun 09:00–22:30. Slots are 30-min session starts;
// a start is valid only when start + session length <= closing time.
export const SESSION_MINUTES = 60;
export const HOURS_SHORT = "pn–czw 18:00–22:00, pt–nd 09:00–22:30";
export const HOURS_LINES = ["Poniedziałek – Czwartek: 18:00 – 22:00", "Piątek – Niedziela: 09:00 – 22:30"];

const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export const getOpeningHours = (d: Date) => {
  const day = d.getDay(); // 0 = Sunday
  return day >= 1 && day <= 4 ? { open: "18:00", close: "22:00" } : { open: "09:00", close: "22:30" };
};

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const isPastDay = (d: Date, now: Date = new Date()) => startOfDay(d) < startOfDay(now);

export const getSlots = (d: Date, sessionMinutes: number = SESSION_MINUTES) => {
  const { open, close } = getOpeningHours(d);
  const slots: string[] = [];
  for (let m = toMin(open); m + sessionMinutes <= toMin(close); m += 30) slots.push(fmt(m));
  return slots;
};

/** Slots still bookable: none on past days, only future starts today. */
export const getAvailableSlots = (d: Date, now: Date = new Date(), sessionMinutes: number = SESSION_MINUTES) => {
  if (isPastDay(d, now)) return [];
  const slots = getSlots(d, sessionMinutes);
  if (startOfDay(d).getTime() !== startOfDay(now).getTime()) return slots;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return slots.filter((s) => toMin(s) > nowMin);
};

export const isDayBookable = (d: Date, now: Date = new Date(), sessionMinutes: number = SESSION_MINUTES) =>
  getAvailableSlots(d, now, sessionMinutes).length > 0;

export const DURATION_OPTIONS = [60, 90, 120, 180, 240, 480, 600];

/** Session length (minutes) implied by a price-list package title; 60 when unknown. */
// Old and new package names (PL/NL) → canonical package + default session length (minutes).
const PACKAGE_MAP: [RegExp, string, number][] = [
  [/^(wynajem|studio huren)/, "Wynajem bez realizatora", 60],
  [/^(basic|sesja z realizatorem|pilot wokalu|vocal pilot)/, "Pilot wokalu", 90],
  [/^(standard|singiel|single)/, "Singiel", 180],
  [/^(premium|dzień nagraniowy|dzien nagraniowy|ep)/, "EP 3 utwory", 180],
  [/^(monthly|abonament|karnet|strippenkaart)/, "Karnet 10 h", 60],
  [/^podcast/, "Podcast", 120],
  [/^(pierwsza sesja|voor het eerst)/, "Pierwsza sesja dla nowych", 120],
  [/^(dodatkowa godzina|extra uur)/, "Dodatkowa godzina z realizatorem", 60],
];
const matchPackage = (pkg: string | null | undefined) => {
  const p = (pkg ?? "").trim().toLowerCase();
  return p ? PACKAGE_MAP.find(([re]) => re.test(p)) : undefined;
};

// Hourly sessions ("Sesja z realizatorem 2 h", "Sessie met geluidstechnicus 2 uur") keep their name and hours.
const hourlySession = (pkg: string | null | undefined) => {
  const m = (pkg ?? "").trim().toLowerCase().match(/^(sesja z realizatorem|sessie met (?:geluids)?technicus)\s+(\d+)\s*(h|uur)$/);
  return m ? Number(m[2]) * 60 : undefined;
};

export const durationFromPackage = (pkg: string | null | undefined): number =>
  hourlySession(pkg) ?? matchPackage(pkg)?.[2] ?? SESSION_MINUTES;

/** New package name for old PL names; NL names and unknown values pass through unchanged. */
export const canonicalPackage = (pkg: string): string => {
  if (hourlySession(pkg)) return pkg;
  const m = matchPackage(pkg);
  if (!m || /^(vocal pilot|single|strippenkaart|extra uur|voor het eerst|podcast)/i.test(pkg.trim())) return pkg;
  return m[1];
};

