import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Havola ulashilganda chiqadigan rasm (build paytida bir marta yaratiladi).
export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#F4F2ED",
          color: "#17161A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 26,
              background: "#3B2FD0",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 56,
              fontWeight: 700,
            }}
          >
            9
          </div>
          <div style={{ fontSize: 56, fontWeight: 700 }}>9brain</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 80, fontWeight: 700, color: "#3B2FD0" }}>
            Hammasi yodda.
          </div>
          <div style={{ fontSize: 34, color: "#5E5A66", maxWidth: 980 }}>
            Rejalar, ishlar, g‘oyalar, qaydlar, doimiy to‘lovlar va kirim-chiqim
            bitta joyda.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {[
            ["#DDF3EC", "#0B5E48", "Ishlar"],
            ["#FCEFD6", "#6B4100", "G‘oyalar"],
            ["#E2EEFB", "#0B4A80", "Qaydlar"],
            ["#ECEAFE", "#1E1773", "To‘lovlar"],
          ].map(([bg, fg, label]) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                background: bg,
                color: fg,
                fontSize: 28,
                fontWeight: 600,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
