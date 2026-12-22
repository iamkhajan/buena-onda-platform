import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../../../shared/fonts";
import { type MapPinId, MexicoMapSvg, type RegionFocus } from "./MexicoMapSvg";

type Props = {
  readonly focus: RegionFocus;
  readonly badge: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly point1Es: string;
  readonly point1En: string;
  readonly point2Es: string;
  readonly point2En: string;
  readonly pinsCsv: string;
  readonly showUsBorder: boolean;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const VALID_PINS = new Set<MapPinId>([
  "tijuana",
  "chihuahua",
  "monterrey",
  "guadalajara",
  "cdmx",
  "oaxaca",
  "chiapas",
  "yucatan",
]);

const MexicoRegionPanelInner: React.FC<Props> = ({
  focus,
  badge,
  titleEs,
  titleEn,
  point1Es,
  point1En,
  point2Es,
  point2En,
  pinsCsv,
  showUsBorder,
  accentColor,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exitOpacity = interpolate(
    frame,
    [Math.max(0, durationInFrames - 14), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const slideX = interpolate(frame, [0, 18], [46, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const activePins = pinsCsv
    .split(",")
    .map((s) => s.trim())
    .filter((s): s is MapPinId => VALID_PINS.has(s as MapPinId));

  return (
    <div
      style={{
        position: "absolute",
        top: 84,
        right: 52,
        width: 472,
        backgroundColor: "rgba(13, 18, 26, 0.88)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderTop: `4px solid ${accentColor}`,
        borderRadius: 22,
        padding: "22px 24px 24px 24px",
        boxShadow: "0 20px 54px rgba(0, 0, 0, 0.52)",
        opacity: Math.min(enterOpacity, exitOpacity),
        translate: `${slideX}px 0px`,
        ...style,
      }}
    >
      {/* Header badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          borderRadius: 999,
          padding: "5px 14px",
          marginBottom: 10,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: 999,
            backgroundColor: accentColor,
          }}
        />
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            color: accentColor,
          }}
        >
          {badge}
        </span>
      </div>

      {/* Bilingual Title */}
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 32,
          fontWeight: 800,
          color: "#FFFFFF",
          lineHeight: 1.15,
        }}
      >
        {titleEs}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 20,
          fontWeight: 500,
          color: "#F6D794",
          marginTop: 4,
          marginBottom: 14,
        }}
      >
        {titleEn}
      </div>

      {/* Stylized Mexico SVG Map */}
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.04)",
          borderRadius: 16,
          padding: "12px 10px 8px 10px",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <MexicoMapSvg
          focus={focus}
          activePins={activePins}
          showUsBorder={showUsBorder}
          width={400}
        />
      </div>

      {/* Key points */}
      {point1Es || point2Es ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginTop: 16,
          }}
        >
          {point1Es ? (
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: accentColor,
                  marginTop: 9,
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: 21,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1.22,
                  }}
                >
                  {point1Es}
                </div>
                {point1En ? (
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontSize: 16,
                      fontWeight: 400,
                      color: "rgba(255, 255, 255, 0.74)",
                      marginTop: 2,
                    }}
                  >
                    {point1En}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {point2Es ? (
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: accentColor,
                  marginTop: 9,
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: 21,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1.22,
                  }}
                >
                  {point2Es}
                </div>
                {point2En ? (
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontSize: 16,
                      fontWeight: 400,
                      color: "rgba(255, 255, 255, 0.74)",
                      marginTop: 2,
                    }}
                  >
                    {point2En}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export const MexicoRegionPanel = Interactive.create({
  Component: MexicoRegionPanelInner,
  layout: "none",
  schema: {
    focus: {
      type: "string",
      default: "all",
      description: "Active region (all, norte, centro, sureste, cdmx, guadalajara)",
    },
    badge: {
      type: "string",
      default: "MAPA DE MÉXICO",
      description: "Top badge label",
    },
    titleEs: {
      type: "string",
      default: "Las 3 Regiones",
      description: "Spanish title",
    },
    titleEn: {
      type: "string",
      default: "The 3 Regions",
      description: "English subtitle",
    },
    point1Es: {
      type: "string",
      default: "",
      description: "Key point 1 (Spanish)",
    },
    point1En: {
      type: "string",
      default: "",
      description: "Key point 1 (English)",
    },
    point2Es: {
      type: "string",
      default: "",
      description: "Key point 2 (Spanish)",
    },
    point2En: {
      type: "string",
      default: "",
      description: "Key point 2 (English)",
    },
    pinsCsv: {
      type: "string",
      default: "",
      description: "Comma-separated pins",
    },
    showUsBorder: {
      type: "boolean",
      default: false,
      description: "Highlight US border",
    },
    accentColor: {
      type: "color",
      default: "#1F9D8B",
      description: "Accent color",
    },
  },
});
