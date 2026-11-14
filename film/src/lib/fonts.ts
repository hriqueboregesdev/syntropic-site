import { continueRender, delayRender, staticFile } from "remotion";

/** Instrument Sans variável (OFL), registrada como "Syntropic Sans" antes do primeiro quadro. */
const FILES = [
  { file: "fonts/instrument-sans-latin-wdth-normal.woff2", range: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
  { file: "fonts/instrument-sans-latin-ext-wdth-normal.woff2", range: "U+0100-02AF, U+1E00-1EFF, U+20A0-20AB, U+20AD-20CF, U+2C60-2C7F, U+A720-A7FF" },
];

let started = false;

export function loadFonts() {
  if (started || typeof document === "undefined") return;
  started = true;
  const handle = delayRender("Carregando Instrument Sans");
  Promise.all(
    FILES.map(async ({ file, range }) => {
      const face = new FontFace("Syntropic Sans", `url(${staticFile(file)}) format("woff2")`, {
        weight: "400 700",
        stretch: "75% 100%",
        style: "normal",
        unicodeRange: range,
      });
      await face.load();
      document.fonts.add(face);
    }),
  )
    .then(() => document.fonts.ready)
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
}
