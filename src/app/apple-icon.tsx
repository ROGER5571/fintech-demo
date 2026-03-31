import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function AppleIcon() {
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
          fontFamily: "Segoe UI",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 236,
            height: 236,
            borderRadius: 78,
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
