import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(160deg, #040b18 0%, #0d1c46 48%, #2f5fff 100%)",
          color: "white",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          fontFamily: "Segoe UI",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 36,
            borderRadius: 112,
            border: "1px solid rgba(255,255,255,0.14)",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 220,
            height: 220,
            borderRadius: 70,
            background: "linear-gradient(145deg, #1c45c8, #4a72ff)",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 28px 60px rgba(7, 21, 63, 0.45)",
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: "-0.06em",
          }}
        >
          ZP
        </div>
      </div>
    ),
    size,
  );
}
