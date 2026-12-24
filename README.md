<div align="center">

# Nine Eleven Mockups

**Clickable web mockups of the Nine Eleven watch face, to see and tune the design before it goes to the watch.**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![CI](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
[![License](https://img.shields.io/github/license/pi0trdotsys/WearOS-Nine-Eleven-Mockups)](LICENSE)

[**The finished watch face**](https://github.com/pi0trdotsys/WearOS-Nine-Eleven) · [Report a problem](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/issues)

</div>

This is where the look of [Nine Eleven](https://github.com/pi0trdotsys/WearOS-Nine-Eleven), a watch face for Wear OS, was designed. In the browser you can switch the car, the time format and the battery level and see at once how the face reacts, without building an app or wearing a watch.

The goal was a calm, futuristic look: near-black background, one orange accent and silhouettes of modern supercars and classics, on the main screen and on the always-on display. In the mockups the design is called *Apex Dial*.

## Screenshots

| Configurator | Mid-engine hypercar | 60s muscle fastback | Always-on display |
|---|---|---|---|
| ![Watch face preview with a list of cars, the time format switch and the battery slider below it](docs/screenshots/en/configurator.png) | ![Round watch face with an orange hypercar silhouette, the time 10:09, steps, temperature and battery](docs/screenshots/en/main-hypercar.png) | ![The same watch face with a classic fastback silhouette](docs/screenshots/en/main-classic.png) | ![Black always-on version with the car as a thin orange outline](docs/screenshots/en/aod.png) |

## Features

- **Live preview.** The clock runs and the minute ring moves, just as on the watch.
- **Six car silhouettes.** Three modern (mid-engine hypercar, electric hyper-sedan, grand tourer) and three classics (60s muscle fastback, 70s wedge, 50s roadster).
- **Quick switches.** 24-hour or 12-hour time and a slider for the battery level.
- **Always-on display.** A separate screen with a pure black background and the car as an outline, which is safer for the display.
- **In Polish and English.** The pages and the labels on the watch face follow the language of your browser, and you can switch it at the bottom of the page.
- **Sharp at any size.** Cars and the ring are vector drawings (SVG), without images.
- **Ready to hand over.** Positions use the 480×480 grid of the watch, and the data the face needs is described by types.

## Getting started

You need [Bun](https://bun.sh) and Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups.git
cd WearOS-Nine-Eleven-Mockups
bun install
bun run dev
```

Open <http://localhost:8080> for the main screen and <http://localhost:8080/aod> for the always-on display.

`npm install` and `npm run dev` work too, but only Bun installs the exact versions from `bun.lock`.

## How it works

| Path | What is inside |
|---|---|
| `src/components/watchface/WatchFace.tsx` | the whole watch face, built from the parts below |
| `CarSilhouette.tsx`, `cars.ts` | drawing a car and the shapes of the six cars |
| `TickRing.tsx`, `TimeDisplay.tsx` | minute ring and clock |
| `EnergyBadge.tsx`, `MetricRow.tsx` | energy bar and the row with steps, temperature and battery |
| `WatchShell.tsx` | the watch case around the face |
| `types.ts` | data the watch face needs, a contract for the real implementation |
| `useWatchFaceState.ts` | the clock and the sample data |
| `src/lib/i18n.ts` | all texts in Polish and English |
| `src/routes/index.tsx`, `src/routes/aod.tsx` | the two screens |

Steps, temperature and energy are sample values. The real ones come only in the watch app.

## Tech stack

- TypeScript, React 19, TanStack Start and Router, Vite
- Tailwind CSS 4 and Radix UI components in the shadcn/ui style (`src/components/ui/`)
- ESLint, Prettier and Bun

## Development

```bash
bun run lint      # ESLint, also run by CI
bun run test      # tests of the texts in both languages, also run by CI
bun run format    # Prettier
bun run build     # production build, also run by CI
bun run preview   # shows the finished build
```

The project is connected to the [Lovable editor](https://lovable.dev/projects/02fba1a4-decb-48aa-987f-61579f18769e). Changes pushed to `main` appear there, and changes made there come back as commits. For this reason do not rewrite the published history (no force push, rebase or amend of pushed commits).

## Project status

Active. The design has already been carried over to the [real watch face](https://github.com/pi0trdotsys/WearOS-Nine-Eleven), which has since gone its own way: it uses a seven-segment clock, three cars and nine color themes. Known limits:

- This is only a mockup. It does not run on a watch and does not read any real data.

## License

[MIT](LICENSE)
