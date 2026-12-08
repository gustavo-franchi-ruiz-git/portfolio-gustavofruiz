import { ImageResponse } from "next/og";
import { content, site, type Locale } from "./data";

export const ogSize = { width: 1200, height: 630 };

export function renderOgImage(locale: Locale) {
  const t = content[locale];
  const tags = t.meta.ogTags;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#2a1233",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              border: "3px solid #e7d3f2",
              borderRadius: 14,
              fontSize: 26,
              fontWeight: 700,
              color: "#e7d3f2",
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#e7d3f2" }}>
            {t.meta.jobTitle}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.02 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, lineHeight: 1.3, color: "#efe6f6", maxWidth: 980 }}>
            {t.hero.title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.12)",
                  fontSize: 24,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#e7d3f2" }}>
            {site.url.replace("https://www.", "")}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
