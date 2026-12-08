import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const alt = `Case study by ${profile.fullName}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const regular = await readFile(join(process.cwd(), "assets/fonts/inter-latin-400-normal.woff"));
const semibold = await readFile(join(process.cwd(), "assets/fonts/inter-latin-600-normal.woff"));

const BG = "#14171a";
const TEXT = "#eceef0";
const MUTED = "#969ea6";
const LINE = "#2d3238";
const ACCENT = "#62d2c0";

/** One share card per case study: what it is, the headline result, the stack. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
  const p = projects[index];
  const titleSize = p.title.length > 34 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: BG,
          color: TEXT,
          fontFamily: "Inter",
          backgroundImage: `radial-gradient(circle at 92% 8%, rgba(98,210,192,0.16), rgba(20,23,26,0) 46%)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, letterSpacing: 3, color: MUTED }}>
          <div style={{ display: "flex", color: ACCENT }}>{`CASE 0${index + 1}`}</div>
          <div style={{ display: "flex" }}>{p.kind.toUpperCase()}</div>
          {p.live ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                border: `1px solid ${ACCENT}`,
                color: ACCENT,
                borderRadius: 999,
                padding: "6px 16px",
                letterSpacing: 1,
                fontSize: 20,
              }}
            >
              <div style={{ width: 9, height: 9, borderRadius: 9, background: ACCENT }} />
              Live dashboard
            </div>
          ) : null}
          <div style={{ display: "flex", marginLeft: "auto", letterSpacing: 0 }}>
            {profile.siteUrl.replace("https://", "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: titleSize, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>
            {p.title}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: MUTED, lineHeight: 1.35, maxWidth: 1000 }}>{p.short}</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", fontSize: 52, fontWeight: 600, color: ACCENT, letterSpacing: -2 }}>
              {p.metric.value}
            </div>
            <div style={{ display: "flex", fontSize: 22, color: MUTED }}>{p.metric.label}</div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 10, maxWidth: 640 }}>
            {p.stack.slice(0, 5).map((t) => (
              <div
                key={t}
                style={{ display: "flex", border: `1px solid ${LINE}`, borderRadius: 999, padding: "7px 16px", fontSize: 20, color: MUTED }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, style: "normal", weight: 400 },
        { name: "Inter", data: semibold, style: "normal", weight: 600 },
      ],
    },
  );
}
