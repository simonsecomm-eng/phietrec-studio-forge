import { describe, it, expect } from "vitest";
import { getSlots, getAvailableSlots, isDayBookable, durationFromPackage, canonicalPackage } from "./openingHours";

const mon = new Date(2026, 11, 7); // Monday
const fri = new Date(2026, 11, 11); // Friday
const early = new Date(2026, 11, 1, 8, 0);

describe("session fits before closing", () => {
  it("Mon 1h last start 21:00", () => expect(getSlots(mon, 60).slice(-1)[0]).toBe("21:00"));
  it("Mon 3h last start 19:00", () => expect(getSlots(mon, 180).slice(-1)[0]).toBe("19:00"));
  it("Mon 8h not bookable", () => expect(isDayBookable(mon, early, 480)).toBe(false));
  it("Fri 10h last start 12:30", () => expect(getSlots(fri, 600).slice(-1)[0]).toBe("12:30"));
  it("past starts today hidden", () =>
    expect(getAvailableSlots(fri, new Date(2026, 11, 11, 12, 0), 60)[0]).toBe("12:30"));
});

describe("package durations", () => {
  it.each([["Basic", 90], ["Sesja z realizatorem", 90], ["Pilot wokalu", 90], ["Vocal pilot", 90], ["STANDARD", 180], ["Singiel", 180], ["Single", 180], ["Sessie met geluidstechnicus 2 uur", 120], ["Premium", 180], ["Dzień nagraniowy", 180], ["EP 3 utwory", 180], ["Monthly 10", 60], ["Karnet 10 h", 60], ["Strippenkaart 10 uur", 60], ["Podcast", 120], ["Pierwsza sesja dla nowych", 120], ["Extra uur", 60], ["Wynajem studia", 60], ["Studio huren zonder technicus", 60], ["Sesja z realizatorem 2 h", 120], ["Sessie met technicus 3 uur", 180], [null, 60]])("%s", (p, m) =>
    expect(durationFromPackage(p as string | null)).toBe(m));
});

describe("canonical package names", () => {
  it.each([["Basic", "Pilot wokalu"], ["Standard", "Singiel"], ["Premium", "EP 3 utwory"], ["Monthly 20", "Karnet 10 h"], ["Single", "Single"], ["Wynajem studia", "Wynajem bez realizatora"], ["Wynajem bez realizatora", "Wynajem bez realizatora"], ["Studio huren zonder technicus", "Wynajem bez realizatora"], ["Dodatkowa godzina z realizatorem", "Dodatkowa godzina z realizatorem"], ["Extra uur", "Extra uur"], ["Sesja z realizatorem 3 h", "Sesja z realizatorem 3 h"], ["Singiel", "Singiel"]])("%s", (a, b) =>
    expect(canonicalPackage(a)).toBe(b));
});

