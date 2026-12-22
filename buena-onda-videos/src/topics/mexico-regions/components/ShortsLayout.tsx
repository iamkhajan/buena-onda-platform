import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BILINGUAL_CAPTIONS } from "../data/subtitles";
import { BODY_FONT, HEADING_FONT } from "../../../shared/fonts";
import { type MapPinId, MexicoMapSvg, type RegionFocus } from "./MexicoMapSvg";

/* -------------------------------------------------------------------------- */
/*                                 ShortHeader                                */
/* -------------------------------------------------------------------------- */

type ShortHeaderProps = {
  readonly badge: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const ShortHeaderInner: React.FC<ShortHeaderProps> = ({
  badge,
  titleEs,
  titleEn,
  accentColor,
  style,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const slideY = interpolate(frame, [0, 14], [-18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 96,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity,
        translate: `0px ${slideY}px`,
        ...style,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          border: `1px solid ${accentColor}`,
          borderRadius: 999,
          padding: "7px 20px",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: accentColor,
          }}
        />
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            color: accentColor,
          }}
        >
          {badge}
        </span>
      </div>

      <h1
        style={{
          margin: 0,
          fontFamily: HEADING_FONT,
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.08,
          color: "#FFFFFF",
        }}
      >
        {titleEs}
      </h1>

      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 30,
          fontWeight: 600,
          color: "#F6D794",
          marginTop: 10,
          lineHeight: 1.2,
        }}
      >
        {titleEn}
      </div>
    </div>
  );
};

export const ShortHeader = Interactive.create({
  Component: ShortHeaderInner,
  layout: "none",
  schema: {
    badge: { type: "string", default: "ESPAÑOL REAL · PARTE 1 / 3", description: "Top badge" },
    titleEs: { type: "string", default: "¿Cómo se divide México?", description: "Spanish hook title" },
    titleEn: { type: "string", default: "How Mexico Is Divided", description: "English subtitle" },
    accentColor: { type: "color", default: "#E07A3D", description: "Accent color" },
  },
});

/* -------------------------------------------------------------------------- */
/*                          ShortBilingualSubtitles                           */
/* -------------------------------------------------------------------------- */

type ShortSubtitlesProps = {
  readonly showEnglish: boolean;
  readonly style?: React.CSSProperties;
};

const ShortBilingualSubtitlesInner: React.FC<ShortSubtitlesProps> = ({
  showEnglish,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activeCaption = BILINGUAL_CAPTIONS.find(
    (c) => currentMs >= c.startMs && currentMs <= c.endMs,
  );

  if (!activeCaption) {
    return null;
  }

  const elapsedMs = currentMs - activeCaption.startMs;
  const remainingMs = activeCaption.endMs - currentMs;

  const fadeIn = interpolate(elapsedMs, [0, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(remainingMs, [0, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isTeacher = activeCaption.speaker === "Maestro Jorge";
  const badgeColor = isTeacher ? "#1F9D8B" : "#E07A3D";

  return (
    <div
      style={{
        position: "absolute",
        top: 944,
        left: 48,
        right: 48,
        minHeight: 215,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: Math.min(fadeIn, fadeOut),
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          backgroundColor: "rgba(13, 19, 28, 0.9)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: 22,
          padding: "18px 28px 22px 28px",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: badgeColor,
            }}
          />
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.72)",
            }}
          >
            {activeCaption.speaker}
          </span>
        </div>

        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 39,
            fontWeight: 800,
            lineHeight: 1.2,
            color: "#FFFFFF",
          }}
        >
          {activeCaption.es}
        </div>

        {showEnglish ? (
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 27,
              fontWeight: 500,
              lineHeight: 1.26,
              color: "#F6D794",
            }}
          >
            {activeCaption.en}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const ShortBilingualSubtitles = Interactive.create({
  Component: ShortBilingualSubtitlesInner,
  layout: "none",
  schema: {
    showEnglish: {
      type: "boolean",
      default: true,
      description: "Show English translation",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                               ShortMapVisual                               */
/* -------------------------------------------------------------------------- */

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

type ShortMapVisualProps = {
  readonly focus: RegionFocus;
  readonly label: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly bulletEs: string;
  readonly bulletEn: string;
  readonly pinsCsv: string;
  readonly showUsBorder: boolean;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const ShortMapVisualInner: React.FC<ShortMapVisualProps> = ({
  focus,
  label,
  titleEs,
  titleEn,
  bulletEs,
  bulletEn,
  pinsCsv,
  showUsBorder,
  accentColor,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 10), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const slideY = interpolate(frame, [0, 14], [24, 0], {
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
        top: 1188,
        left: 48,
        right: 48,
        height: 492,
        backgroundColor: "rgba(13, 19, 28, 0.9)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderTop: `5px solid ${accentColor}`,
        borderRadius: 24,
        padding: "24px 30px",
        boxSizing: "border-box",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
        display: "flex",
        alignItems: "center",
        gap: 24,
        opacity: Math.min(enter, exit),
        translate: `0px ${slideY}px`,
        ...style,
      }}
    >
      {/* Left: Stylized Mexico Map */}
      <div
        style={{
          flex: "0 0 490px",
          backgroundColor: "rgba(255, 255, 255, 0.04)",
          borderRadius: 18,
          border: "1px solid rgba(255, 255, 255, 0.09)",
          padding: "16px 14px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        <MexicoMapSvg
          focus={focus}
          activePins={activePins}
          showUsBorder={showUsBorder}
          width={450}
        />
      </div>

      {/* Right: Bilingual Info */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingRight: 28,
        }}
      >
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            color: accentColor,
            marginBottom: 8,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 36,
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
            fontSize: 23,
            fontWeight: 600,
            color: "#F6D794",
            marginTop: 6,
            lineHeight: 1.25,
          }}
        >
          {titleEn}
        </div>

        <div
          style={{
            marginTop: 20,
            paddingTop: 18,
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 24,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.28,
            }}
          >
            {bulletEs}
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 19,
              fontWeight: 400,
              color: "rgba(255, 255, 255, 0.76)",
              marginTop: 6,
              lineHeight: 1.3,
            }}
          >
            {bulletEn}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ShortMapVisual = Interactive.create({
  Component: ShortMapVisualInner,
  layout: "none",
  schema: {
    focus: { type: "string", default: "all", description: "Active region" },
    label: { type: "string", default: "MAPA DE MÉXICO", description: "Eyebrow label" },
    titleEs: { type: "string", default: "Zona Norte", description: "Spanish title" },
    titleEn: { type: "string", default: "Northern Mexico", description: "English subtitle" },
    bulletEs: { type: "string", default: "En los límites con EE.UU.", description: "Spanish key point" },
    bulletEn: { type: "string", default: "Borders the United States", description: "English key point" },
    pinsCsv: { type: "string", default: "", description: "Comma-separated pins" },
    showUsBorder: { type: "boolean", default: false, description: "Highlight US border" },
    accentColor: { type: "color", default: "#E07A3D", description: "Accent color" },
  },
});

/* -------------------------------------------------------------------------- */
/*                            ShortGeographyVisual                            */
/* -------------------------------------------------------------------------- */

const SHORT_LANDSCAPES = [
  { es: "Desiertos", en: "Deserts", color: "#E07A3D", icon: "☀️", delay: 168 },
  { es: "Montañas", en: "Mountains", color: "#8FA8BF", icon: "⛰️", delay: 200 },
  { es: "Mar", en: "Oceans & Coasts", color: "#2DA6C8", icon: "🌊", delay: 240 },
  { es: "Planicies", en: "Plains", color: "#7BB661", icon: "🌾", delay: 345 },
] as const;

const ShortGeographyVisualInner: React.FC<{
  readonly style?: React.CSSProperties;
}> = ({ style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 10), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 1188,
        left: 48,
        right: 48,
        height: 492,
        backgroundColor: "rgba(13, 19, 28, 0.9)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderTop: "5px solid #E6A82E",
        borderRadius: 24,
        padding: "26px 32px",
        boxSizing: "border-box",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: Math.min(enter, exit),
        ...style,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            color: "#E6A82E",
          }}
        >
          DIVERSIDAD GEOGRÁFICA · LANDSCAPES
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 38,
            fontWeight: 800,
            color: "#FFFFFF",
            marginTop: 6,
          }}
        >
          Áreas Geográficas de México
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
          marginTop: 18,
          flex: 1,
        }}
      >
        {SHORT_LANDSCAPES.map((item) => {
          const itemOpacity = interpolate(
            frame,
            [item.delay, item.delay + 12],
            [0.35, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const itemScale = interpolate(
            frame,
            [item.delay, item.delay + 14],
            [0.96, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) },
          );

          return (
            <div
              key={item.es}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderLeft: `6px solid ${item.color}`,
                borderRadius: 18,
                padding: "18px 22px",
                opacity: itemOpacity,
                scale: `${itemScale}`,
              }}
            >
              <span style={{ fontSize: 42 }}>{item.icon}</span>
              <div>
                <div
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: 31,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  {item.es}
                </div>
                <div
                  style={{
                    fontFamily: BODY_FONT,
                    fontSize: 21,
                    fontWeight: 500,
                    color: "#F6D794",
                    marginTop: 2,
                  }}
                >
                  {item.en}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ShortGeographyVisual = Interactive.create({
  Component: ShortGeographyVisualInner,
  layout: "none",
});

/* -------------------------------------------------------------------------- */
/*                              ShortQuoteVisual                              */
/* -------------------------------------------------------------------------- */

type ShortQuoteProps = {
  readonly quoteEs: string;
  readonly quoteEn: string;
  readonly attribution: string;
  readonly style?: React.CSSProperties;
};

const ShortQuoteVisualInner: React.FC<ShortQuoteProps> = ({
  quoteEs,
  quoteEn,
  attribution,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 10), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 1188,
        left: 48,
        right: 48,
        height: 492,
        backgroundColor: "rgba(13, 19, 28, 0.92)",
        border: "1px solid rgba(230, 168, 46, 0.42)",
        borderTop: "5px solid #E6A82E",
        borderRadius: 24,
        padding: "38px 46px",
        boxSizing: "border-box",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        opacity: Math.min(enter, exit),
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 78,
          fontWeight: 800,
          color: "#E6A82E",
          lineHeight: 0.65,
          marginBottom: 16,
        }}
      >
        “
      </div>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 40,
          fontWeight: 800,
          color: "#FFFFFF",
          lineHeight: 1.24,
        }}
      >
        {quoteEs}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 27,
          fontWeight: 500,
          fontStyle: "italic",
          color: "#F6D794",
          marginTop: 18,
          lineHeight: 1.32,
        }}
      >
        {quoteEn}
      </div>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "rgba(255, 255, 255, 0.65)",
          marginTop: 26,
          paddingTop: 18,
          borderTop: "1px solid rgba(255, 255, 255, 0.14)",
        }}
      >
        — {attribution}
      </div>
    </div>
  );
};

export const ShortQuoteVisual = Interactive.create({
  Component: ShortQuoteVisualInner,
  layout: "none",
  schema: {
    quoteEs: {
      type: "string",
      default: "Todos nos sentimos mexicanos y vamos a seguir siendo siempre mexicanos.",
      description: "Spanish quote",
    },
    quoteEn: {
      type: "string",
      default: "We all feel Mexican, and we will always continue to be Mexican.",
      description: "English translation",
    },
    attribution: {
      type: "string",
      default: "Maestro Jorge Ambriz",
      description: "Attribution",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                             ShortCdmxStatVisual                            */
/* -------------------------------------------------------------------------- */

const ShortCdmxStatVisualInner: React.FC<{
  readonly style?: React.CSSProperties;
}> = ({ style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 10), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 1188,
        left: 48,
        right: 48,
        height: 492,
        backgroundColor: "rgba(13, 19, 28, 0.92)",
        border: "1px solid rgba(255, 107, 107, 0.42)",
        borderTop: "5px solid #FF6B6B",
        borderRadius: 24,
        padding: "24px 30px",
        boxSizing: "border-box",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        gap: 24,
        opacity: Math.min(enter, exit),
        ...style,
      }}
    >
      <div
        style={{
          flex: "0 0 470px",
          backgroundColor: "rgba(255, 255, 255, 0.04)",
          borderRadius: 18,
          border: "1px solid rgba(255, 255, 255, 0.09)",
          padding: "16px 14px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        <MexicoMapSvg focus="cdmx" activePins={["cdmx"]} width={430} />
      </div>

      <div style={{ flex: 1, paddingRight: 20 }}>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            color: "#FF6B6B",
            marginBottom: 10,
          }}
        >
          CIUDAD DE MÉXICO · CDMX
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 78,
            fontWeight: 800,
            color: "#FF6B6B",
            lineHeight: 0.95,
          }}
        >
          ~22M
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 32,
            fontWeight: 800,
            color: "#FFFFFF",
            marginTop: 6,
          }}
        >
          personas
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 22,
            fontWeight: 500,
            color: "#F6D794",
            marginTop: 14,
            lineHeight: 1.3,
          }}
        >
          One of the most populated urban areas in Latin America
        </div>
      </div>
    </div>
  );
};

export const ShortCdmxStatVisual = Interactive.create({
  Component: ShortCdmxStatVisualInner,
  layout: "none",
});
