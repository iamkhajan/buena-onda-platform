import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../../../shared/fonts";
import { MexicoMapSvg } from "./MexicoMapSvg";

type Props = {
  readonly eyebrow: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly subtitle: string;
};

const IntroCardInner: React.FC<Props> = ({
  eyebrow,
  titleEs,
  titleEn,
  subtitle,
}) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const titleY = interpolate(frame, [6, 24], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [18, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const mapOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const mapScale = interpolate(frame, [10, 32], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at 75% 42%, #1C313A 0%, #0F1720 55%, #090D14 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "90px 110px",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top 3-color Mexican cultural accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          display: "flex",
        }}
      >
        <div style={{ flex: 1, backgroundColor: "#E07A3D" }} />
        <div style={{ flex: 1, backgroundColor: "#1F9D8B" }} />
        <div style={{ flex: 1, backgroundColor: "#E6A82E" }} />
      </div>

      {/* Left copy block */}
      <div style={{ maxWidth: 880, zIndex: 2 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(31, 157, 139, 0.16)",
            border: "1px solid rgba(31, 157, 139, 0.45)",
            borderRadius: 999,
            padding: "8px 20px",
            marginBottom: 28,
            opacity: titleOpacity,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: "#38C9B4",
            }}
          />
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: "#7FE4D5",
            }}
          >
            {eyebrow}
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: HEADING_FONT,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.05,
            color: "#FFFFFF",
            opacity: titleOpacity,
            translate: `0px ${titleY}px`,
          }}
        >
          {titleEs}
        </h1>

        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 44,
            fontWeight: 700,
            color: "#F6D794",
            marginTop: 18,
            opacity: subOpacity,
          }}
        >
          {titleEn}
        </div>

        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 28,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.76)",
            marginTop: 26,
            lineHeight: 1.4,
            opacity: subOpacity,
          }}
        >
          {subtitle}
        </div>

        {/* Region color pills */}
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 38,
            opacity: subOpacity,
          }}
        >
          {[
            { name: "Zona Norte", color: "#E07A3D" },
            { name: "Zona Centro", color: "#1F9D8B" },
            { name: "Zona Sureste", color: "#E6A82E" },
          ].map((r) => (
            <div
              key={r.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "rgba(255, 255, 255, 0.07)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: 12,
                padding: "10px 18px",
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: r.color,
                }}
              />
              <span
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                {r.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right stylized Mexico Map */}
      <div
        style={{
          opacity: mapOpacity,
          scale: `${mapScale}`,
          zIndex: 2,
          backgroundColor: "rgba(255, 255, 255, 0.04)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: 28,
          padding: "34px 28px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.45)",
        }}
      >
        <MexicoMapSvg focus="all" activePins={["monterrey", "cdmx", "yucatan"]} width={640} />
      </div>
    </div>
  );
};

export const IntroCard = Interactive.create({
  Component: IntroCardInner,
  layout: "absolute-fill",
  schema: {
    eyebrow: {
      type: "string",
      default: "CONVERSACIÓN EN ESPAÑOL · SPANISH CONVERSATION",
      description: "Eyebrow label",
    },
    titleEs: {
      type: "string",
      default: "Las 3 Regiones de México",
      description: "Main Spanish title",
    },
    titleEn: {
      type: "string",
      default: "The 3 Regions of Mexico",
      description: "English title",
    },
    subtitle: {
      type: "string",
      default: "Con Maestro Jorge Ambriz y Khajan Pandey · Subtítulos bilingües",
      description: "Subtitle line",
    },
  },
});
