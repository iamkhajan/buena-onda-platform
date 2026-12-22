import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../fonts";

/* -------------------------------------------------------------------------- */
/*                                KeyPointCard                                */
/* -------------------------------------------------------------------------- */

type KeyPointProps = {
  readonly label: string;
  readonly textEs: string;
  readonly textEn: string;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const KeyPointCardInner: React.FC<KeyPointProps> = ({
  label,
  textEs,
  textEn,
  accentColor,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const slideY = interpolate(frame, [0, 16], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 174,
        width: 410,
        backgroundColor: "rgba(13, 18, 26, 0.88)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderLeft: `5px solid ${accentColor}`,
        borderRadius: 18,
        padding: "18px 22px 20px 22px",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.46)",
        opacity: Math.min(enter, exit),
        translate: `0px ${slideY}px`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 15,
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
          fontSize: 27,
          fontWeight: 800,
          color: "#FFFFFF",
          lineHeight: 1.22,
        }}
      >
        {textEs}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 19,
          fontWeight: 500,
          color: "#F6D794",
          marginTop: 8,
          lineHeight: 1.3,
        }}
      >
        {textEn}
      </div>
    </div>
  );
};

export const KeyPointCard = Interactive.create({
  Component: KeyPointCardInner,
  layout: "none",
  schema: {
    label: {
      type: "string",
      default: "DATO CLAVE · KEY FACT",
      description: "Card header label",
    },
    textEs: {
      type: "string",
      default: "Catedrales, universidades y arquitectura colonial",
      description: "Spanish text",
    },
    textEn: {
      type: "string",
      default: "Cathedrals, universities & colonial architecture",
      description: "English translation",
    },
    accentColor: {
      type: "color",
      default: "#1F9D8B",
      description: "Accent color",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                               GeographyCard                                */
/* -------------------------------------------------------------------------- */

type GeographyProps = {
  readonly titleEs: string;
  readonly titleEn: string;
  readonly style?: React.CSSProperties;
};

const LANDSCAPES = [
  { es: "Desiertos", en: "Deserts", color: "#E07A3D", icon: "☀️", delay: 6 },
  { es: "Montañas", en: "Mountains", color: "#8FA8BF", icon: "⛰️", delay: 32 },
  { es: "Mar", en: "Oceans & Coasts", color: "#2DA6C8", icon: "🌊", delay: 62 },
  { es: "Planicies", en: "Plains", color: "#7BB661", icon: "🌾", delay: 112 },
] as const;

const GeographyCardInner: React.FC<GeographyProps> = ({
  titleEs,
  titleEn,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 14), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const slideX = interpolate(frame, [0, 18], [44, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 110,
        right: 52,
        width: 452,
        backgroundColor: "rgba(13, 18, 26, 0.88)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderTop: "4px solid #E6A82E",
        borderRadius: 22,
        padding: "22px 24px 24px 24px",
        boxShadow: "0 20px 54px rgba(0, 0, 0, 0.5)",
        opacity: Math.min(enter, exit),
        translate: `${slideX}px 0px`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.09em",
          textTransform: "uppercase",
          color: "#E6A82E",
        }}
      >
        DIVERSIDAD GEOGRÁFICA · GEOGRAPHY
      </div>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 30,
          fontWeight: 800,
          color: "#FFFFFF",
          marginTop: 6,
        }}
      >
        {titleEs}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 19,
          fontWeight: 500,
          color: "#F6D794",
          marginTop: 2,
          marginBottom: 18,
        }}
      >
        {titleEn}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {LANDSCAPES.map((item) => {
          const itemOpacity = interpolate(
            frame,
            [item.delay, item.delay + 12],
            [0.22, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          );
          const itemScale = interpolate(
            frame,
            [item.delay, item.delay + 14],
            [0.95, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            },
          );

          return (
            <div
              key={item.es}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderLeft: `4px solid ${item.color}`,
                borderRadius: 14,
                padding: "12px 16px",
                opacity: itemOpacity,
                scale: `${itemScale}`,
              }}
            >
              <span style={{ fontSize: 28 }}>{item.icon}</span>
              <div>
                <div
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: 23,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1.15,
                  }}
                >
                  {item.es}
                </div>
                <div
                  style={{
                    fontFamily: BODY_FONT,
                    fontSize: 16,
                    fontWeight: 500,
                    color: "rgba(255, 255, 255, 0.72)",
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

export const GeographyCard = Interactive.create({
  Component: GeographyCardInner,
  layout: "none",
  schema: {
    titleEs: {
      type: "string",
      default: "Paisajes de México",
      description: "Spanish title",
    },
    titleEn: {
      type: "string",
      default: "Landscapes of Mexico",
      description: "English title",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                                 QuoteBanner                                */
/* -------------------------------------------------------------------------- */

type QuoteProps = {
  readonly quoteEs: string;
  readonly quoteEn: string;
  readonly attribution: string;
  readonly style?: React.CSSProperties;
};

const QuoteBannerInner: React.FC<QuoteProps> = ({
  quoteEs,
  quoteEn,
  attribution,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 14), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const slideX = interpolate(frame, [0, 18], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        right: 52,
        width: 460,
        backgroundColor: "rgba(13, 18, 26, 0.9)",
        border: "1px solid rgba(230, 168, 46, 0.38)",
        borderTop: "4px solid #E6A82E",
        borderRadius: 22,
        padding: "26px 28px 28px 28px",
        boxShadow: "0 20px 54px rgba(0, 0, 0, 0.55)",
        opacity: Math.min(enter, exit),
        translate: `${slideX}px 0px`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 54,
          fontWeight: 800,
          color: "#E6A82E",
          lineHeight: 0.7,
          marginBottom: 14,
        }}
      >
        “
      </div>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 28,
          fontWeight: 800,
          color: "#FFFFFF",
          lineHeight: 1.28,
        }}
      >
        {quoteEs}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 20,
          fontWeight: 500,
          fontStyle: "italic",
          color: "#F6D794",
          marginTop: 14,
          lineHeight: 1.35,
        }}
      >
        {quoteEn}
      </div>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "rgba(255, 255, 255, 0.65)",
          marginTop: 18,
          paddingTop: 14,
          borderTop: "1px solid rgba(255, 255, 255, 0.14)",
        }}
      >
        — {attribution}
      </div>
    </div>
  );
};

export const QuoteBanner = Interactive.create({
  Component: QuoteBannerInner,
  layout: "none",
  schema: {
    quoteEs: {
      type: "string",
      default: "México es un país diverso, pero que tiene una unidad.",
      description: "Spanish quote",
    },
    quoteEn: {
      type: "string",
      default: "Mexico is a diverse country, yet one with unity.",
      description: "English translation",
    },
    attribution: {
      type: "string",
      default: "Maestro Jorge Ambriz",
      description: "Quote author",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                                 StatCallout                                */
/* -------------------------------------------------------------------------- */

type StatProps = {
  readonly bigValue: string;
  readonly unitEs: string;
  readonly captionEs: string;
  readonly captionEn: string;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const StatCalloutInner: React.FC<StatProps> = ({
  bigValue,
  unitEs,
  captionEs,
  captionEn,
  accentColor,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const scale = interpolate(frame, [0, 16], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 174,
        width: 410,
        backgroundColor: "rgba(13, 18, 26, 0.9)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderLeft: `6px solid ${accentColor}`,
        borderRadius: 20,
        padding: "22px 26px 24px 26px",
        boxShadow: "0 18px 46px rgba(0, 0, 0, 0.5)",
        opacity: Math.min(enter, exit),
        scale: `${scale}`,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 64,
            fontWeight: 800,
            color: accentColor,
            lineHeight: 1,
          }}
        >
          {bigValue}
        </span>
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 28,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1,
          }}
        >
          {unitEs}
        </span>
      </div>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 22,
          fontWeight: 700,
          color: "#FFFFFF",
          marginTop: 12,
          lineHeight: 1.25,
        }}
      >
        {captionEs}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 17,
          fontWeight: 500,
          color: "#F6D794",
          marginTop: 6,
          lineHeight: 1.3,
        }}
      >
        {captionEn}
      </div>
    </div>
  );
};

export const StatCallout = Interactive.create({
  Component: StatCalloutInner,
  layout: "none",
  schema: {
    bigValue: {
      type: "string",
      default: "~22M",
      description: "Big number",
    },
    unitEs: {
      type: "string",
      default: "personas",
      description: "Unit label",
    },
    captionEs: {
      type: "string",
      default: "Una de las zonas más pobladas de América Latina",
      description: "Spanish caption",
    },
    captionEn: {
      type: "string",
      default: "One of the most populated urban areas in Latin America",
      description: "English caption",
    },
    accentColor: {
      type: "color",
      default: "#FF6B6B",
      description: "Accent color",
    },
  },
});
