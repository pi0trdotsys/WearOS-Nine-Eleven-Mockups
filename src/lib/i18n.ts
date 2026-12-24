/**
 * All texts of the mockups in Polish and English.
 * Product names (Apex Dial, Wear OS) and symbols (AOD, 24H, AM) stay the same in both.
 */

export const LANGUAGES = ["pl", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

const en = {
  // Watch face
  faceEnergy: "ENERGY",
  faceSteps: "STEPS",
  faceTemperature: "TEMP",
  faceBattery: "BATTERY",

  // Cars
  carHyperMid: "Mid-engine hypercar",
  carElectricGt: "Electric hyper-sedan",
  carFrontEngineGt: "Modern grand tourer",
  carMuscleFastback: "60s muscle fastback",
  carWedge70s: "70s wedge",
  carRoadster50s: "50s roadster",

  // Controls
  silhouette: "Silhouette",
  modern: "Modern",
  classics: "Classics",
  format: "Format",
  battery: "Battery",
  batteryLevel: "Battery level",
  language: "Language",
  languageAuto: "System default",

  // Always-on display
  aodNote: "Ambient · 1 Hz · outline only",
  aodHeading: "Always-On Display",
  mainScreen: "MAIN SCREEN",

  // Page titles and descriptions
  siteTitle: "Apex Dial — Wear OS watch face",
  siteDescription:
    "Future-tech-minimalism Wear OS watch face with supercar and classic-car silhouettes.",
  mainTitle: "Apex Dial — main watch face mockup",
  mainDescription:
    "Interactive Wear OS watch face mockup: minute ring, energy readout, supercar and classic silhouettes, condensed time.",
  mainShortDescription:
    "Interactive Wear OS watch face mockup with supercar and classic-car silhouettes.",
  aodTitle: "Apex Dial — always-on display mockup",
  aodDescription:
    "Ambient variant of the Apex Dial watch face: pure black, outline silhouette, minimal pixel coverage for burn-in safety.",
  aodShortDescription:
    "Ambient Wear OS watch face variant with outline-only car silhouette and low pixel coverage.",

  // Error pages
  notFound: "Page not found",
  notFoundDetails: "The page you're looking for doesn't exist or has been moved.",
  loadFailed: "This page didn't load",
  loadFailedDetails: "Something went wrong on our end. You can try refreshing or head back home.",
  tryAgain: "Try again",
  goHome: "Go home",
};

export type TextKey = keyof typeof en;

const pl: Record<TextKey, string> = {
  faceEnergy: "ENERGIA",
  faceSteps: "KROKI",
  faceTemperature: "TEMP",
  faceBattery: "BATERIA",

  carHyperMid: "Hypercar z centralnym silnikiem",
  carElectricGt: "Elektryczny hipersedan",
  carFrontEngineGt: "Nowoczesny grand tourer",
  carMuscleFastback: "Muscle car fastback z lat 60.",
  carWedge70s: "Klin z lat 70.",
  carRoadster50s: "Roadster z lat 50.",

  silhouette: "Sylwetka",
  modern: "Nowoczesne",
  classics: "Klasyki",
  format: "Format",
  battery: "Bateria",
  batteryLevel: "Poziom baterii",
  language: "Język",
  languageAuto: "Jak w systemie",

  aodNote: "Tryb ambient · 1 Hz · sam kontur",
  aodHeading: "Ekran zawsze włączony",
  mainScreen: "EKRAN GŁÓWNY",

  siteTitle: "Apex Dial — tarcza na Wear OS",
  siteDescription:
    "Minimalistyczna, futurystyczna tarcza na Wear OS z sylwetkami superaut i klasyków.",
  mainTitle: "Apex Dial — makieta głównej tarczy",
  mainDescription:
    "Interaktywna makieta tarczy na Wear OS: pierścień minut, poziom energii, sylwetki superaut i klasyków, wąskie cyfry godziny.",
  mainShortDescription: "Interaktywna makieta tarczy na Wear OS z sylwetkami superaut i klasyków.",
  aodTitle: "Apex Dial — makieta ekranu zawsze włączonego",
  aodDescription:
    "Wersja tarczy Apex Dial na ekran zawsze włączony: czysta czerń, sam kontur auta i jak najmniej świecących pikseli, żeby nie wypalać ekranu.",
  aodShortDescription:
    "Wersja tarczy na ekran zawsze włączony: sam kontur auta i mało świecących pikseli.",

  notFound: "Nie ma takiej strony",
  notFoundDetails: "Strona, której szukasz, nie istnieje albo została przeniesiona.",
  loadFailed: "Strona się nie wczytała",
  loadFailedDetails: "Coś poszło nie tak po naszej stronie. Odśwież stronę albo wróć na początek.",
  tryAgain: "Spróbuj ponownie",
  goHome: "Strona główna",
};

export const TEXTS: Record<Language, Record<TextKey, string>> = { pl, en };

export const LANGUAGE_COOKIE = "apex-dial-lang";

/** The language picked by the visitor, or null when the page should follow the system. */
export function chosenLanguage(cookies: string | null | undefined): Language | null {
  const value = new RegExp(`(?:^|;\\s*)${LANGUAGE_COOKIE}=(\\w+)`).exec(cookies ?? "")?.[1];
  return LANGUAGES.find((language) => language === value) ?? null;
}

/** Polish for Polish, English for any other language. Takes `Accept-Language` or a single tag. */
export function systemLanguage(preferred: string | null | undefined): Language {
  return /^\s*pl\b/i.test(preferred ?? "") ? "pl" : "en";
}

export function requestLanguage(request: Request): Language {
  return (
    chosenLanguage(request.headers.get("cookie")) ??
    systemLanguage(request.headers.get("accept-language"))
  );
}
