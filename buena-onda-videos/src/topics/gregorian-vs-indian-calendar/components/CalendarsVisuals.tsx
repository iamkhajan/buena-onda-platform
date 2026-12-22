import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, HEADING_FONT, HINDI_FONT } from "../../../shared/fonts";

/* -------------------------------------------------------------------------- */
/*                             CalendarsIntroCard                             */
/* -------------------------------------------------------------------------- */

type IntroProps = {
  readonly eyebrow: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly subtitle: string;
};

const CalendarsIntroCardInner: React.FC<IntroProps> = ({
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
  const titleY = interpolate(frame, [6, 24], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subOpacity = interpolate(frame, [16, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const visualOpacity = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const visualScale = interpolate(frame, [10, 34], [0.94, 1], {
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
          "radial-gradient(circle at 74% 42%, #1E2F3B 0%, #0F1720 56%, #080C12 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "86px 104px",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
    >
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

      {/* Left minimal copy */}
      <div style={{ maxWidth: 840, zIndex: 2 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(31, 157, 139, 0.16)",
            border: "1px solid rgba(31, 157, 139, 0.45)",
            borderRadius: 999,
            padding: "8px 20px",
            marginBottom: 24,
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
            fontSize: 88,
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
            fontSize: 40,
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
            fontSize: 26,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.76)",
            marginTop: 22,
            opacity: subOpacity,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Right visual preview */}
      <div
        style={{
          width: 740,
          opacity: visualOpacity,
          scale: `${visualScale}`,
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            borderRadius: 24,
            overflow: "hidden",
            border: "2px solid rgba(255, 255, 255, 0.18)",
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.55)",
            position: "relative",
            height: 420,
          }}
        >
          <Img
            src={staticFile(
              "gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg",
            )}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(13,18,26,0.04) 55%, rgba(13,18,26,0.84) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 18,
              left: 22,
              right: 22,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(13, 18, 26, 0.88)",
                border: "1px solid #1F9D8B",
                borderRadius: 12,
                padding: "8px 16px",
                fontFamily: HEADING_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              1 de Enero · Solar
            </div>
            <div
              style={{
                backgroundColor: "rgba(13, 18, 26, 0.88)",
                border: "1px solid #E07A3D",
                borderRadius: 12,
                padding: "8px 16px",
                fontFamily: HEADING_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: "#F6D794",
              }}
            >
              Chaitra · Lunisolar
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <div
            style={{
              flex: 1,
              height: 156,
              borderRadius: 18,
              overflow: "hidden",
              border: "1px solid rgba(31, 157, 139, 0.45)",
              position: "relative",
            }}
          >
            <Img
              src={staticFile(
                "gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg",
              )}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div
            style={{
              flex: 1,
              height: 156,
              borderRadius: 18,
              overflow: "hidden",
              border: "1px solid rgba(224, 122, 61, 0.45)",
              position: "relative",
            }}
          >
            <Img
              src={staticFile(
                "gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg",
              )}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const CalendarsIntroCard = Interactive.create({
  Component: CalendarsIntroCardInner,
  layout: "absolute-fill",
  schema: {
    eyebrow: {
      type: "string",
      default: "BUENA ONDA · ESPAÑOL REAL",
      description: "Eyebrow label",
    },
    titleEs: {
      type: "string",
      default: "Dos Calendarios, Dos Mundos",
      description: "Main Spanish title",
    },
    titleEn: {
      type: "string",
      default: "Gregorian vs. Bharat's Panchang",
      description: "English title",
    },
    subtitle: {
      type: "string",
      default: "Maestro Jorge Ambriz & Khajan Pandey",
      description: "Subtitle line",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                             CalendarsOutroCard                             */
/* -------------------------------------------------------------------------- */

type OutroProps = {
  readonly titleEs: string;
  readonly titleEn: string;
  readonly closingNoteEs: string;
  readonly closingNoteEn: string;
};

const CalendarsOutroCardInner: React.FC<OutroProps> = ({
  titleEs,
  titleEn,
  closingNoteEs,
  closingNoteEn,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cardsY = interpolate(frame, [12, 30], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cardsOpacity = interpolate(frame, [12, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at 22% 28%, #1E2E3A 0%, #0F1720 55%, #080C12 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "78px 104px 72px 104px",
        boxSizing: "border-box",
        opacity,
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            fontFamily: HEADING_FONT,
            fontSize: 72,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.06,
          }}
        >
          {titleEs}
        </h2>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 34,
            fontWeight: 600,
            color: "#F6D794",
            marginTop: 10,
          }}
        >
          {titleEn}
        </div>
      </div>

      {/* 3 Clean Visual Recap Cards */}
      <div
        style={{
          display: "flex",
          gap: 28,
          opacity: cardsOpacity,
          translate: `0px ${cardsY}px`,
        }}
      >
        {[
          {
            title: "Gregoriano",
            sub: "1582 · 100% Solar",
            line: "365 días (+1) · Mitos romanos",
            image:
              "gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg",
            color: "#1F9D8B",
          },
          {
            title: "Panchang",
            sub: "Chaitra (चैत्र) · Lunisolar",
            line: "354 días + Adhik Maas",
            image:
              "gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg",
            color: "#E07A3D",
          },
          {
            title: "Festivales",
            sub: "Vikram 2083 · Shak 1948",
            line: "Diwali, Holi y Navratri",
            image:
              "gregorian-vs-indian-calendar/references/06-diwali-lunar-festivals.jpg",
            color: "#E6A82E",
          },
        ].map((card) => (
          <div
            key={card.title}
            style={{
              flex: 1,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderTop: `5px solid ${card.color}`,
              borderRadius: 22,
              overflow: "hidden",
            }}
          >
            <div style={{ height: 220, overflow: "hidden" }}>
              <Img
                src={staticFile(card.image)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: "20px 24px 24px 24px" }}>
              <div
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: 32,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontFamily: HINDI_FONT,
                  fontSize: 20,
                  fontWeight: 600,
                  color: card.color,
                  marginTop: 4,
                }}
              >
                {card.sub}
              </div>
              <div
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 20,
                  fontWeight: 500,
                  color: "rgba(255, 255, 255, 0.82)",
                  marginTop: 10,
                }}
              >
                {card.line}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.14)",
          paddingTop: 22,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            {closingNoteEs}
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 20,
              fontWeight: 500,
              color: "#F6D794",
              marginTop: 4,
            }}
          >
            {closingNoteEn}
          </div>
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: "#7FE4D5",
            backgroundColor: "rgba(31, 157, 139, 0.16)",
            border: "1px solid rgba(31, 157, 139, 0.45)",
            borderRadius: 14,
            padding: "14px 26px",
          }}
        >
          ¿Qué Año Nuevo celebras tú?
        </div>
      </div>
    </div>
  );
};

export const CalendarsOutroCard = Interactive.create({
  Component: CalendarsOutroCardInner,
  layout: "absolute-fill",
  schema: {
    titleEs: {
      type: "string",
      default: "Dos calendarios, un mismo cielo",
      description: "Closing Spanish title",
    },
    titleEn: {
      type: "string",
      default: "Two calendars, one shared sky",
      description: "Closing English subtitle",
    },
    closingNoteEs: {
      type: "string",
      default: "¡Síguenos en Buena Onda!",
      description: "Closing Spanish CTA",
    },
    closingNoteEn: {
      type: "string",
      default: "Follow Buena Onda for more Spanish conversations.",
      description: "Closing English CTA",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                  CalendarConceptPanel (Visual-First, Minimal)              */
/* -------------------------------------------------------------------------- */

type ConceptPanelProps = {
  readonly imagePath: string;
  readonly imageTag?: string;
  readonly badge: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const CalendarConceptPanelInner: React.FC<ConceptPanelProps> = ({
  imagePath,
  imageTag,
  badge,
  titleEs,
  titleEn,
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
  const popScale = interpolate(frame, [0, 16], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const imgScale = interpolate(
    frame,
    [0, Math.max(30, durationInFrames)],
    [1.0, 1.09],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 84,
        right: 52,
        width: 452,
        backgroundColor: "rgba(13, 18, 26, 0.88)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderTop: `4px solid ${accentColor}`,
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: "0 20px 54px rgba(0, 0, 0, 0.52)",
        opacity: Math.min(enter, exit),
        scale: `${popScale}`,
        ...style,
      }}
    >
      {/* Large animated reference image */}
      <div
        style={{
          width: "100%",
          height: 268,
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#090D14",
        }}
      >
        <Img
          src={staticFile(imagePath)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: `${imgScale}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(13,18,26,0.16) 0%, rgba(13,18,26,0.0) 58%, rgba(13,18,26,0.82) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 16,
            backgroundColor: "rgba(13, 18, 26, 0.88)",
            border: `1px solid ${accentColor}`,
            borderRadius: 999,
            padding: "5px 14px",
            fontFamily: HEADING_FONT,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: accentColor,
          }}
        >
          {badge}
        </div>
        {imageTag ? (
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: 16,
              right: 16,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(13, 18, 26, 0.92)",
                border: `2px solid ${accentColor}`,
                borderRadius: 12,
                padding: "7px 18px",
                fontFamily: HEADING_FONT,
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#FFFFFF",
                boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
              }}
            >
              {imageTag}
            </div>
          </div>
        ) : null}
      </div>

      {/* Minimal 2-line caption */}
      <div style={{ padding: "16px 22px 18px 22px" }}>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 26,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.18,
          }}
        >
          {titleEs}
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 17,
            fontWeight: 600,
            color: "#F6D794",
            marginTop: 4,
          }}
        >
          {titleEn}
        </div>
      </div>
    </div>
  );
};

export const CalendarConceptPanel = Interactive.create({
  Component: CalendarConceptPanelInner,
  layout: "none",
  schema: {
    imagePath: {
      type: "string",
      default:
        "gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg",
      description: "Reference image path inside public/",
    },
    imageTag: {
      type: "string",
      default: "",
      description: "Optional callout stamp directly on the reference image",
    },
    badge: {
      type: "string",
      default: "SOLAR",
      description: "Top pill label",
    },
    titleEs: {
      type: "string",
      default: "365 Días + Bisiesto",
      description: "Short Spanish headline",
    },
    titleEn: {
      type: "string",
      default: "Solar Orbit",
      description: "Short English cue",
    },
    accentColor: {
      type: "color",
      default: "#1F9D8B",
      description: "Accent color",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                    DaysOfWeekPanel & WeekdayPopupOverlay (1.0x)            */
/* -------------------------------------------------------------------------- */

const WEEKDAYS = [
  { day: "Lunes", origin: "Luna", icon: "🌙", color: "#B8D0EB", delaySec: 2.4, endSec: 5.65 },
  { day: "Martes", origin: "Marte", icon: "🔴", color: "#E07A3D", delaySec: 5.65, endSec: 7.65 },
  { day: "Miércoles", origin: "Mercurio", icon: "☿", color: "#9CC4B2", delaySec: 7.65, endSec: 9.9 },
  { day: "Jueves", origin: "Júpiter", icon: "♃", color: "#E6A82E", delaySec: 9.9, endSec: 11.7 },
  { day: "Viernes", origin: "Venus", icon: "♀", color: "#F29CB8", delaySec: 11.7, endSec: 13.5 },
  { day: "Sábado", origin: "Sabat judío", icon: "✡", color: "#7FE4D5", delaySec: 13.5, endSec: 16.8 },
  { day: "Domingo", origin: "Dominus Dei", icon: "☀️", color: "#F6D794", delaySec: 16.8, endSec: 22.8 },
] as const;

type DaysProps = {
  readonly titleEs: string;
  readonly style?: React.CSSProperties;
};

const DaysOfWeekPanelInner: React.FC<DaysProps> = ({ titleEs, style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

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
  const slideX = interpolate(frame, [0, 16], [42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 84,
        right: 52,
        width: 410,
        backgroundColor: "rgba(13, 18, 26, 0.9)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderTop: "4px solid #1F9D8B",
        borderRadius: 22,
        padding: "18px 20px 20px 20px",
        boxShadow: "0 20px 54px rgba(0, 0, 0, 0.52)",
        opacity: Math.min(enter, exit),
        translate: `${slideX}px 0px`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 24,
          fontWeight: 800,
          color: "#FFFFFF",
          marginBottom: 12,
        }}
      >
        {titleEs}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {WEEKDAYS.map((w) => {
          const delayF = Math.round(w.delaySec * fps);
          const itemOpacity = interpolate(frame, [delayF, delayF + 10], [0.24, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const active = frame >= delayF;
          return (
            <div
              key={w.day}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: active
                  ? "rgba(255, 255, 255, 0.08)"
                  : "rgba(255, 255, 255, 0.03)",
                border: active
                  ? `1px solid ${w.color}`
                  : "1px solid rgba(255,255,255,0.08)",
                borderLeft: `4px solid ${w.color}`,
                borderRadius: 11,
                padding: "8px 14px",
                opacity: itemOpacity,
              }}
            >
              <span
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                {w.day}
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 17,
                  fontWeight: 700,
                  color: w.color,
                }}
              >
                {w.origin}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const DaysOfWeekPanel = Interactive.create({
  Component: DaysOfWeekPanelInner,
  layout: "none",
  schema: {
    titleEs: {
      type: "string",
      default: "Los 7 Días",
      description: "Panel header",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                       WeekdayPopupOverlay (Minimal Pop)                    */
/* -------------------------------------------------------------------------- */

type WeekdayPopupProps = {
  readonly style?: React.CSSProperties;
};

const WeekdayPopupOverlayInner: React.FC<WeekdayPopupProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const active = WEEKDAYS.find((w) => sec >= w.delaySec && sec < w.endSec);
  if (!active) {
    return null;
  }

  const age = sec - active.delaySec;
  const remaining = active.endSec - sec;
  const popScale = interpolate(age, [0, 0.24], [0.74, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.7)),
  });
  const opacity = Math.min(
    interpolate(age, [0, 0.14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(remaining, [0, 0.14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 196,
        backgroundColor: "rgba(13, 18, 26, 0.92)",
        border: `2px solid ${active.color}`,
        borderLeft: `8px solid ${active.color}`,
        borderRadius: 20,
        padding: "18px 28px 20px 24px",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.56)",
        opacity,
        scale: `${popScale}`,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 42, lineHeight: 1, color: active.color }}>
          {active.icon}
        </span>
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 46,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.05,
          }}
        >
          {active.day}
        </span>
      </div>
      <div
        style={{
          marginTop: 8,
          fontFamily: BODY_FONT,
          fontSize: 24,
          fontWeight: 700,
          color: "#F6D794",
        }}
      >
        → {active.origin}
      </div>
    </div>
  );
};

export const WeekdayPopupOverlay = Interactive.create({
  Component: WeekdayPopupOverlayInner,
  layout: "none",
  schema: {},
});

/* -------------------------------------------------------------------------- */
/*                       SamvatPopupOverlay (Minimal Pop)                     */
/* -------------------------------------------------------------------------- */

type SamvatPopupProps = {
  readonly vikramDelaySec: number;
  readonly shakDelaySec: number;
  readonly style?: React.CSSProperties;
};

const SamvatPopupOverlayInner: React.FC<SamvatPopupProps> = ({
  vikramDelaySec,
  shakDelaySec,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const sec = frame / fps;

  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const items = [
    {
      icon: "✨",
      title: "Vikram Samvat",
      sub: "2083 · Lunisolar",
      color: "#E07A3D",
      delaySec: vikramDelaySec,
    },
    {
      icon: "🏛️",
      title: "Shak Samvat",
      sub: "1948 · Nacional",
      color: "#E6A82E",
      delaySec: shakDelaySec,
    },
  ] as const;

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 192,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        opacity: exit,
        ...style,
      }}
    >
      {items.map((item) => {
        if (sec < item.delaySec) {
          return null;
        }
        const age = sec - item.delaySec;
        const popScale = interpolate(age, [0, 0.28], [0.74, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.7)),
        });
        const itemOpacity = interpolate(age, [0, 0.14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={item.title}
            style={{
              backgroundColor: "rgba(13, 18, 26, 0.93)",
              border: `2px solid ${item.color}`,
              borderLeft: `8px solid ${item.color}`,
              borderRadius: 18,
              padding: "16px 26px 18px 22px",
              boxShadow: "0 18px 46px rgba(0, 0, 0, 0.56)",
              opacity: itemOpacity,
              scale: `${popScale}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 32, lineHeight: 1 }}>{item.icon}</span>
              <span
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.1,
                }}
              >
                {item.title}
              </span>
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 700,
                color: "#F6D794",
                marginTop: 6,
              }}
            >
              {item.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const SamvatPopupOverlay = Interactive.create({
  Component: SamvatPopupOverlayInner,
  layout: "none",
  schema: {
    vikramDelaySec: {
      type: "number",
      default: 2.6,
      description: "Seconds after mount to pop Vikram Samvat",
      hiddenFromList: false,
    },
    shakDelaySec: {
      type: "number",
      default: 4.5,
      description: "Seconds after mount to pop Shak Samvat",
      hiddenFromList: false,
    },
  },
});
