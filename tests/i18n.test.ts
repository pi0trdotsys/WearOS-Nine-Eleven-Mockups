import { expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { CARS } from "../src/components/watchface/cars";
import { renderErrorPage } from "../src/lib/error-page";
import { LANGUAGES, TEXTS, chosenLanguage, requestLanguage, systemLanguage } from "../src/lib/i18n";

const src = join(import.meta.dir, "..", "src");
// Everything except the dictionary and the shadcn/ui library, which has no texts of this app.
const files = (readdirSync(src, { recursive: true }) as string[])
  .filter((file) => /\.tsx?$/.test(file))
  .filter((file) => file !== join("lib", "i18n.ts") && !file.startsWith(join("components", "ui")))
  .map((file) => ({ file, code: readFileSync(join(src, file), "utf8") }));

test("both languages have the same texts and none is empty", () => {
  expect(Object.keys(TEXTS.pl).sort()).toEqual(Object.keys(TEXTS.en).sort());
  for (const language of LANGUAGES) {
    for (const [key, text] of Object.entries(TEXTS[language])) {
      expect(text.trim(), `${language}.${key}`).not.toBe("");
    }
  }
});

test("every text is used", () => {
  const code = files.map((f) => f.code).join("\n");
  for (const key of Object.keys(TEXTS.en)) {
    expect(new RegExp(`"${key}"|text\\.${key}\\b`).test(code), key).toBe(true);
  }
});

test("no Polish text outside the dictionary", () => {
  for (const { file, code } of files) expect(code, file).not.toMatch(/[ąćęłńóśźż]/i);
});

test("no text written straight into the markup", () => {
  const names = ["Apex Dial", "Wear OS · 480 × 480", "404", "AOD →"];
  for (const { file, code } of files.filter((f) => f.file.endsWith(".tsx"))) {
    const texts = [...code.matchAll(/(?<!=)>\s*([^<>{}=;]*\p{L}{2}[^<>{}=;]*?)\s*</gu)];
    const attributes = [...code.matchAll(/\b(?:aria-label|title|alt|placeholder)="([^"]*)"/g)];
    for (const [, text] of [...texts, ...attributes]) expect(names, file).toContain(text as string);
  }
});

test("every car has a name in both languages", () => {
  for (const car of CARS) {
    for (const language of LANGUAGES) expect(TEXTS[language][car.name], car.id).toBeTruthy();
  }
});

test("the system language decides until the visitor picks one", () => {
  expect(systemLanguage("pl-PL,pl;q=0.9,en;q=0.8")).toBe("pl");
  expect(systemLanguage("pl")).toBe("pl");
  expect(systemLanguage("en-US,en;q=0.9,pl;q=0.8")).toBe("en");
  expect(systemLanguage("de-DE")).toBe("en");
  expect(systemLanguage(null)).toBe("en");

  expect(chosenLanguage("a=1; apex-dial-lang=en; b=2")).toBe("en");
  expect(chosenLanguage("apex-dial-lang=pl")).toBe("pl");
  expect(chosenLanguage("apex-dial-lang=xx")).toBeNull();
  expect(chosenLanguage("not-apex-dial-lang=pl")).toBeNull();
  expect(chosenLanguage(undefined)).toBeNull();

  const headers = { "accept-language": "pl-PL", cookie: "apex-dial-lang=en" };
  expect(requestLanguage(new Request("http://localhost/", { headers }))).toBe("en");
});

test("the server error page is in the language of the visitor", () => {
  for (const language of LANGUAGES) {
    const html = renderErrorPage(language);
    expect(html).toContain(`<html lang="${language}">`);
    for (const key of ["loadFailed", "loadFailedDetails", "tryAgain", "goHome"] as const) {
      expect(html).toContain(TEXTS[language][key]);
    }
  }
});
