<div align="center">

# Nine Eleven Mockups

**Klikalne makiety tarczy Nine Eleven w przeglądarce: obejrzyj i dopracuj wygląd, zanim trafi na zegarek.**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![CI](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
[![Licencja](https://img.shields.io/github/license/pi0trdotsys/WearOS-Nine-Eleven-Mockups)](LICENSE)

[**Gotowa tarcza**](https://github.com/pi0trdotsys/WearOS-Nine-Eleven/blob/main/README.pl.md) · [Zgłoś problem](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/issues)

</div>

Tutaj powstał wygląd [Nine Eleven](https://github.com/pi0trdotsys/WearOS-Nine-Eleven/blob/main/README.pl.md), tarczy na zegarki z Wear OS. W przeglądarce zmieniasz samochód, format godziny i poziom baterii, a tarcza od razu na to reaguje. Nie trzeba budować aplikacji ani zakładać zegarka.

Celem był spokojny, futurystyczny wygląd: prawie czarne tło, jeden pomarańczowy akcent oraz sylwetki nowoczesnych superaut i klasyków, na ekranie głównym i na ekranie zawsze włączonym. W makietach projekt nazywa się *Apex Dial*.

## Zrzuty ekranu

| Konfigurator | Hypercar z centralnym silnikiem | Muscle car fastback z lat 60. | Ekran zawsze włączony |
|---|---|---|---|
| ![Podgląd tarczy, a pod nim lista samochodów, przełącznik formatu godziny i suwak baterii](docs/screenshots/pl/configurator.png) | ![Okrągła tarcza z pomarańczową sylwetką hypercara, godziną 10:09, krokami, temperaturą i baterią](docs/screenshots/pl/main-hypercar.png) | ![Ta sama tarcza z sylwetką klasycznego fastbacka](docs/screenshots/pl/main-classic.png) | ![Czarna wersja always-on z samochodem jako cienkim pomarańczowym konturem](docs/screenshots/pl/aod.png) |

## Funkcje

- **Podgląd na żywo.** Zegar chodzi, a pierścień minut się przesuwa, tak jak na zegarku.
- **Sześć sylwetek samochodów.** Trzy nowoczesne (hypercar z centralnym silnikiem, elektryczny hipersedan, grand tourer) i trzy klasyki (muscle car fastback z lat 60., klin z lat 70., roadster z lat 50.).
- **Szybkie przełączniki.** Godzina w formacie 24 h albo 12 h i suwak poziomu baterii.
- **Ekran zawsze włączony.** Osobny widok z całkiem czarnym tłem i samochodem w postaci konturu, co jest bezpieczniejsze dla wyświetlacza.
- **Po polsku i po angielsku.** Strony i napisy na tarczy są w języku przeglądarki, a zmienisz go na dole strony.
- **Ostre w każdym rozmiarze.** Samochody i pierścień to rysunki wektorowe (SVG), bez obrazów.
- **Gotowe do przekazania.** Położenia są w siatce 480×480 zegarka, a dane potrzebne tarczy opisują typy.

## Jak zacząć

Potrzebujesz [Bun](https://bun.sh) i Node.js 20.19+ albo 22.12+.

```bash
git clone https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups.git
cd WearOS-Nine-Eleven-Mockups
bun install
bun run dev
```

Otwórz <http://localhost:8080>, by zobaczyć ekran główny, i <http://localhost:8080/aod>, by zobaczyć ekran zawsze włączony.

`npm install` i `npm run dev` też działają, ale tylko Bun zainstaluje dokładnie te wersje, które są w `bun.lock`.

## Jak to działa

| Ścieżka | Co tam jest |
|---|---|
| `src/components/watchface/WatchFace.tsx` | cała tarcza, złożona z poniższych części |
| `CarSilhouette.tsx`, `cars.ts` | rysowanie samochodu i kształty sześciu aut |
| `TickRing.tsx`, `TimeDisplay.tsx` | pierścień minut i godzina |
| `EnergyBadge.tsx`, `MetricRow.tsx` | pasek energii oraz rząd z krokami, temperaturą i baterią |
| `WatchShell.tsx` | koperta zegarka wokół tarczy |
| `types.ts` | dane potrzebne tarczy, czyli umowa dla prawdziwej wersji |
| `useWatchFaceState.ts` | zegar i dane przykładowe |
| `src/lib/i18n.ts` | wszystkie teksty po polsku i angielsku |
| `src/routes/index.tsx`, `src/routes/aod.tsx` | dwa ekrany |

Kroki, temperatura i energia to wartości przykładowe. Prawdziwe pojawiają się dopiero na zegarku.

## Technologie

- TypeScript, React 19, TanStack Start i Router, Vite
- Tailwind CSS 4 i komponenty Radix UI w stylu shadcn/ui (`src/components/ui/`)
- ESLint, Prettier i Bun

## Dla deweloperów

```bash
bun run lint      # ESLint, uruchamia go też CI
bun run test      # testy tekstów w obu językach, uruchamia je też CI
bun run format    # Prettier
bun run build     # wersja produkcyjna, buduje ją też CI
bun run preview   # pokazuje gotową wersję
```

Projekt jest połączony z [edytorem Lovable](https://lovable.dev/projects/02fba1a4-decb-48aa-987f-61579f18769e). Zmiany wypchnięte na `main` pojawiają się tam, a zmiany zrobione w edytorze wracają jako commity. Dlatego nie przepisuj opublikowanej historii (bez force push, rebase i amend wypchniętych commitów).

## Status projektu

Projekt aktywny. Wygląd został już przeniesiony na [prawdziwą tarczę](https://github.com/pi0trdotsys/WearOS-Nine-Eleven/blob/main/README.pl.md), która potem poszła własną drogą: ma godzinę siedmiosegmentową, trzy samochody i dziewięć motywów kolorystycznych. Znane ograniczenia:

- To tylko makieta. Nie działa na zegarku i nie czyta prawdziwych danych.

## Licencja

[MIT](LICENSE)
