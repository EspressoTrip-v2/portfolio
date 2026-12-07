import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { pageColour } from "@/config/site";

/** Every share card is the size Open Graph and LinkedIn recommend. */
export const shareImageSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "node_modules/@fontsource/archivo/files");

// Read inside the render, not at the top level: link-preview bots get a request-time render that
// imports this module for its metadata exports, so a top-level read would run (and fail) outside
// the image route. Cached, because with cacheComponents uncached file reads make the image dynamic.
async function loadFonts() {
  "use cache";
  cacheLife("max");
  const [medium, heavy] = await Promise.all([
    readFile(join(fontDir, "archivo-latin-500-normal.woff")),
    readFile(join(fontDir, "archivo-latin-800-normal.woff")),
  ]);
  // ArrayBuffers: serialisable for the cache, and accepted by ImageResponse's font option.
  return [toArrayBuffer(medium), toArrayBuffer(heavy)] as const;
}

function toArrayBuffer(buffer: Buffer) {
  return new Uint8Array(buffer).buffer;
}

// Tripped theme colours (see src/app/globals.css).
const steel = pageColour;
const ink = "#121314";
const ink2 = "#34383C";
const tape = "#151515";
const tapeText = "#F4F4F0";
const panel = "#1C1D1F";
const marker = "#F2C230";
const red = "#D8261C";

const tapeTilts = [-1.6, 0.9];

/** Largest tape lettering that keeps a line on one strip inside the card; long names like "powersync-service" shrink. */
function tapeSize(text: string): number {
  const widestLine = 1000;
  const widthPerLetter = 0.95;
  return Math.min(92, Math.floor(widestLine / (text.length * widthPerLetter)));
}

function Tape({ text, tilt, size: fontSize }: { text: string; tilt: number; size: number }) {
  return (
    <div
      style={{
        display: "flex",
        background: tape,
        color: tapeText,
        fontSize,
        fontWeight: 800,
        letterSpacing: fontSize * 0.06,
        padding: `${fontSize * 0.12}px ${fontSize * 0.45}px`,
        borderRadius: 6,
        transform: `rotate(${tilt}deg)`,
        boxShadow: "0 4px 0 rgba(0,0,0,0.25)",
      }}
    >
      {text.toUpperCase()}
    </div>
  );
}

/** What one share card says: the label-tape lines, a line under them, and the dark board's markers and note. */
export type ShareCard = {
  tapes: string[];
  subtitle: string;
  markers: string[];
  note: string;
};

/**
 * Renders a 1200 x 630 share card in the Tripped style: label-tape title lines on brushed steel, and a dark
 * board of cable markers with a red lamp beside a short note.
 */
export async function renderShareImage({ tapes, subtitle, markers, note }: ShareCard): Promise<ImageResponse> {
  const [medium, heavy] = await loadFonts();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: `linear-gradient(180deg, #CCD0D3, ${steel} 45%, #B9BEC1)`,
        padding: "56px 64px",
        fontFamily: "Archivo",
        color: ink,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Each line steps a little further right and leans the other way, like tape stuck on by hand. */}
        {tapes.map((text, index) => (
          <div key={text} style={{ display: "flex", marginLeft: index * 40 }}>
            <Tape text={text} tilt={tapeTilts[index % tapeTilts.length]} size={tapeSize(text)} />
          </div>
        ))}
        <div style={{ display: "flex", marginTop: 18, fontSize: 30, fontWeight: 500, color: ink2 }}>{subtitle}</div>
      </div>

      {/* Cable markers on a dark board, with a lamp beside the note */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          background: panel,
          borderRadius: 10,
          padding: "18px 22px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {markers.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                background: marker,
                color: ink,
                fontSize: 26,
                fontWeight: 800,
                padding: "6px 14px",
                borderRadius: 4,
              }}
            >
              {item}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexShrink: 0, alignItems: "center", gap: 10, color: tapeText, fontSize: 26 }}>
          <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, background: red }} />
          {note}
        </div>
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [
        { name: "Archivo", data: medium, weight: 500, style: "normal" },
        { name: "Archivo", data: heavy, weight: 800, style: "normal" },
      ],
    },
  );
}
