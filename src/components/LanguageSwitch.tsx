import { useRouter } from "@tanstack/react-router";
import { chooseLanguage, useLanguage } from "@/lib/language";

export function LanguageSwitch() {
  const { choice, tr } = useLanguage();
  const router = useRouter();

  const options = [
    { value: null, label: tr("languageAuto") },
    { value: "pl", label: "Polski" },
    { value: "en", label: "English" },
  ] as const;

  return (
    <div role="group" aria-label={tr("language")} className="flex flex-wrap justify-center gap-2">
      {options.map(({ value, label }) => {
        const active = value === choice;
        return (
          <button
            key={label}
            lang={value ?? undefined}
            aria-pressed={active}
            onClick={() => {
              chooseLanguage(value);
              // Page titles and descriptions come from the routes, so they are read again.
              void router.invalidate();
            }}
            className="px-3 py-1 text-[11px] transition-colors"
            style={{
              fontFamily: "var(--font-wf-mono)",
              letterSpacing: "0.14em",
              border: `1px solid ${active ? "var(--wf-accent)" : "var(--wf-hairline-strong)"}`,
              color: active ? "var(--wf-accent)" : "var(--wf-ink-muted)",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
