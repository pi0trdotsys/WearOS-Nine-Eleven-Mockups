# Nine Eleven Mockups (WearOS-Nine-Eleven-Mockups)

**Mockups for the Nine Eleven Wear OS watch face · Makiety tarczy Wear OS Nine Eleven**

[![CI](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups/actions/workflows/ci.yml)

Web mockups (TypeScript) of the "Car Silhouette Watch" Wear OS watch face: silhouettes of the latest supercars and classics, main screen plus always-on display (AOD), in an aesthetic "future tech minimalism" style. The implementation of the real watch face lives in [WearOS-Nine-Eleven](https://github.com/pi0trdotsys/WearOS-Nine-Eleven).

Original project brief (in Polish):

> Zaprojektuj i popraw UX/UI tej aplikacji na WearOS, mają tu być sylwetki najnowszych superaut oraz klasyków (ekran główny + AOD). Popraw tarczę by była astheatic future tech minilalism. Chcę by po prostu była ładna. Zaprojektuj makiety w TypeScript i napisz dokumentację dla Claude, który będzie implementował logikę tego projektu

In English: redesign and improve the UX/UI of this Wear OS app with silhouettes of the latest supercars and classics (main screen + AOD), make the face "aesthetic future tech minimalism", simply make it pretty, design the mockups in TypeScript and write documentation for Claude, who will implement the logic of the project.

## Features

- Watch face mockup components in `src/components/watchface/`: `WatchFace`, `WatchShell`, `CarSilhouette`, `TimeDisplay`, `TickRing`, `EnergyBadge`, `MetricRow`
- Car definitions in `cars.ts` and shared types in `types.ts`; state handled by the `useWatchFaceState` hook
- Two routes: the main face (`src/routes/index.tsx`) and the always-on display (`src/routes/aod.tsx`)

## Tech stack

- TypeScript, React 19, TanStack Start / Router, Vite
- Tailwind CSS 4, Radix UI primitives (shadcn/ui-style components in `src/components/ui/`)
- ESLint + Prettier; bun lockfile (`bun.lock`) and npm scripts in `package.json`
- Built with [Lovable](https://lovable.dev)

## Getting started

You need Node.js and npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone https://github.com/pi0trdotsys/WearOS-Nine-Eleven-Mockups.git
cd WearOS-Nine-Eleven-Mockups
npm i
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run format`.

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/02fba1a4-decb-48aa-987f-61579f18769e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Project status

Active

## License

MIT - see [LICENSE](LICENSE).
