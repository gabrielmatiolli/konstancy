import { ImageResponse } from "next/og";

export const alt = "Konstancy: a vó já treinou hoje. E você?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Prévia do link no WhatsApp e nas redes sociais. */
export default function ImagemDeCompartilhamento() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#08372a",
        color: "#ffffff",
        fontSize: 104,
        letterSpacing: "-0.03em",
        lineHeight: 1,
      }}
    >
      <span style={{ fontSize: 36, color: "#bfe3d1", letterSpacing: 0, marginBottom: 40 }}>konstancy</span>
      <span>A vó já treinou hoje.</span>
      <span style={{ color: "#12b76a", marginTop: 12 }}>E você?</span>
    </div>,
    size,
  );
}
