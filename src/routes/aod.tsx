import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { CARS } from "@/components/watchface/cars";
import { WatchFace } from "@/components/watchface/WatchFace";
import { WatchShell } from "@/components/watchface/WatchShell";
import { useWatchFaceState } from "@/components/watchface/useWatchFaceState";
import { tr, useLanguage } from "@/lib/language";

export const Route = createFileRoute("/aod")({
  head: () => ({
    meta: [
      { title: tr("aodTitle") },
      {
        name: "description",
        content: tr("aodDescription"),
      },
      {
        property: "og:title",
        content: tr("aodTitle"),
      },
      {
        property: "og:description",
        content: tr("aodShortDescription"),
      },
    ],
  }),
  component: AodPreview,
});

function AodPreview() {
  const { state, setCarId } = useWatchFaceState(true);
  const { tr } = useLanguage();

  return (
    <main className="min-h-screen px-6 py-12" style={{ background: "var(--studio-bg)" }}>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-12">
        <header className="text-center">
          <p
            className="text-[11px] uppercase"
            style={{
              fontFamily: "var(--font-wf-mono)",
              letterSpacing: "0.5em",
              color: "var(--wf-ink-muted)",
            }}
          >
            {tr("aodNote")}
          </p>
          <h1
            className="mt-3 text-4xl"
            style={{
              fontFamily: "var(--font-wf-display)",
              fontWeight: 300,
              color: "var(--wf-ink)",
            }}
          >
            {tr("aodHeading")}
          </h1>
        </header>

        <WatchShell size={420}>
          <WatchFace state={state} size={420} />
        </WatchShell>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {CARS.map((car) => {
            const active = car.id === state.carId;
            return (
              <button
                key={car.id}
                onClick={() => setCarId(car.id)}
                className="px-3 py-1 text-[11px] transition-colors"
                style={{
                  fontFamily: "var(--font-wf-mono)",
                  letterSpacing: "0.12em",
                  border: `1px solid ${active ? "var(--wf-accent)" : "var(--wf-hairline-strong)"}`,
                  color: active ? "var(--wf-accent)" : "var(--wf-ink-muted)",
                }}
              >
                {tr(car.name)}
              </button>
            );
          })}
        </div>

        <Link
          to="/"
          className="px-4 py-2 text-[11px]"
          style={{
            fontFamily: "var(--font-wf-mono)",
            letterSpacing: "0.2em",
            border: "1px solid var(--wf-hairline-strong)",
            color: "var(--wf-ink)",
          }}
        >
          ← {tr("mainScreen")}
        </Link>

        <LanguageSwitch />
      </div>
    </main>
  );
}
