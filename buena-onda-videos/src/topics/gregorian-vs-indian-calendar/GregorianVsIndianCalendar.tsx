import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, HEADING_FONT, HINDI_FONT } from "../../shared/fonts";

const SLIDES = [
  {
    id: "start",
    speaker: "TWO-SPEAKER INTRO · JORGE (GREGORIAN) & KHAJAN (BHARAT)",
    block: "01 · WHEN THE YEAR STARTS (JAN 1 vs. CHAITRA)",
    titleEs: "No empieza en enero: Bharat comienza en Chaitra (mar–abr)",
    titleEn: "Not January: Bharat's New Year starts in Chaitra (Mar–Apr)",
    titleHi: "जनवरी नहीं: भारत का नववर्ष चैत्र (मार्च–अप्रैल) से शुरू होता है",
    captionEs: "Gregoriano: 1 de enero (invierno) · Bharat: Chaitra (primavera)",
    captionHi: "ग्रेगोरियन: 1 जनवरी · भारत: चैत्र शुक्ल प्रतिपदा / शक 22 मार्च",
    accent: "#E6A82E",
    image: "gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg",
  },
  {
    id: "solar",
    speaker: "SPEAKER 1 · MAESTRO JORGE (GREGORIAN)",
    block: "02 · SOLAR DEPENDENCE — GREGORIAN CALENDAR",
    titleEs: "Base 100% Solar · 365.2425 Días (+1 Día Bisiesto)",
    titleEn: "Purely Solar Cycle · Earth's Orbit Around the Sun",
    titleHi: "पूर्णतः सौर चक्र · हर 4 साल में +1 लीप दिन (29 फ़रवरी)",
    captionEs: "12 meses fijos (28–31 días) para mantener las estaciones alineadas",
    captionHi: "12 निश्चित महीने · ऋतुओं को स्थिर रखने हेतु लीप दिवस",
    accent: "#1F9D8B",
    image: "gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg",
  },
  {
    id: "lunisolar",
    speaker: "SPEAKER 2 · KHAJAN PANDEY (BHARAT)",
    block: "03 · LUNAR & SOLAR DEPENDENCE — BHARAT CALENDAR",
    titleEs: "Lunisolar (Panchang): Meses Lunares + Años Solares",
    titleEn: "Lunar Months (354 Days) + Extra Leap Month (Adhik Maas)",
    titleHi: "चंद्र-सौर (पंचांग): 354 चंद्र दिन + हर ~3 साल में अधिक मास",
    captionEs: "La Luna marca los 12 meses · El Sol ajusta las 6 estaciones (Ritu)",
    captionHi: "चंद्रमा से 12 महीने · सूर्य और अधिक मास से ऋतु संतुलन",
    accent: "#E07A3D",
    image: "gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg",
  },
  {
    id: "months",
    speaker: "BOTH SPEAKERS · 12 MONTHS & NAME ORIGINS",
    block: "04 · HOW MANY MONTHS & ORIGIN OF NAMES",
    titleEs: "12 Meses: Dioses Romanos vs. Constelaciones (Nakshatras)",
    titleEn: "12 Months: Roman Gods & Numerals vs. Bharat's Nakshatras",
    titleHi: "12 महीने: रोमन देवता/अंक बनाम पूर्णिमा के नक्षत्र (चैत्र–फाल्गुन)",
    captionEs: "Janus, Julio, Octo (8) · Chaitra (Chitra) hasta Phalguna",
    captionHi: "चैत्र, वैशाख, कार्तिक... प्रत्येक माह पूर्णिमा के नक्षत्र पर आधारित",
    accent: "#1F9D8B",
    image: "gregorian-vs-indian-calendar/references/05-month-names-origins.jpg",
  },
  {
    id: "purpose-religion",
    speaker: "BOTH SPEAKERS · PURPOSE & RELIGIOUS BACKGROUND",
    block: "05 · PURPOSE & RELIGIOUS ROOTS",
    titleEs: "Reforma de 1582 (Pascua) vs. Astronomía Védica y Festivales",
    titleEn: "1582 Pope Gregory XIII (Easter) vs. Vedic Traditions (Diwali & Holi)",
    titleHi: "1582 ईस्टर सुधार (सिविल) बनाम वैदिक खगोल, मुहूर्त और पर्व",
    captionEs: "2026 (Gregoriano) · 1948 (Era Saka) · 2083 (Vikram Samvat)",
    captionHi: "आज भारत में दोनों साथ चलते हैं: व्यवसाय + सांस्कृतिक पर्व",
    accent: "#E6A82E",
    image: "gregorian-vs-indian-calendar/references/03-origins-rome-vs-india.jpg",
  },
] as const;

const SLIDE_DURATION = 120; // 4s per slide at 30fps

const StoryboardSlide: React.FC<{
  readonly slide: (typeof SLIDES)[number];
}> = ({ slide }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const opacity = interpolate(
    frame,
    [0, 12, SLIDE_DURATION - 12, SLIDE_DURATION],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const scale = interpolate(frame, [0, SLIDE_DURATION], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A", opacity }}>
      <Img
        src={staticFile(slide.image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(13,18,26,0.78) 0%, rgba(13,18,26,0.12) 32%, rgba(13,18,26,0.18) 56%, rgba(13,18,26,0.94) 100%)",
        }}
      />

      {/* Chapter badge top-left */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 56,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "13px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(13, 18, 26, 0.9)",
          border: `2px solid ${slide.accent}`,
          transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: slide.accent,
          }}
        />
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: "#FFFFFF",
          }}
        >
          {slide.block}
        </span>
      </div>

      {/* Speaker assignment badge top-right */}
      <div
        style={{
          position: "absolute",
          top: 44,
          right: 56,
          padding: "12px 22px",
          borderRadius: 14,
          backgroundColor: "rgba(13, 18, 26, 0.86)",
          border: "1px solid rgba(255,255,255,0.2)",
          fontFamily: BODY_FONT,
          fontSize: 17,
          fontWeight: 700,
          color: "#F6D794",
          letterSpacing: "0.04em",
        }}
      >
        {slide.speaker}
      </div>

      {/* Trilingual bottom card */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 44,
          padding: "26px 34px",
          borderRadius: 24,
          backgroundColor: "rgba(13, 18, 26, 0.9)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderLeft: `8px solid ${slide.accent}`,
          transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 40,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.15,
          }}
        >
          {slide.titleEs}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: BODY_FONT,
            fontSize: 26,
            fontWeight: 600,
            color: "#F6D794",
          }}
        >
          {slide.titleEn}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: HINDI_FONT,
            fontSize: 27,
            fontWeight: 600,
            color: "#D6E6F2",
          }}
        >
          {slide.titleHi}
        </div>
        <div
          style={{
            marginTop: 14,
            paddingTop: 12,
            borderTop: "1px solid rgba(255,255,255,0.14)",
            display: "flex",
            justifyContent: "space-between",
            gap: 24,
            fontFamily: BODY_FONT,
            fontSize: 19,
            color: "rgba(255,255,255,0.88)",
          }}
        >
          <span>{slide.captionEs}</span>
          <span style={{ color: "#F6D794", fontFamily: HINDI_FONT }}>
            {slide.captionHi}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CalendarsStoryboard: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A" }}>
      {SLIDES.map((slide, index) => (
        <Sequence
          key={slide.id}
          from={index * SLIDE_DURATION}
          durationInFrames={SLIDE_DURATION}
        >
          <StoryboardSlide slide={slide} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const CalendarsShortPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIndex = Math.min(2, Math.floor(frame / 120));
  const shortVisuals = [
    {
      image: "gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg",
      es: "En Bharat el año NO empieza en enero — ¡empieza en Chaitra!",
      en: "Bharat's New Year isn't Jan 1 — it starts in Chaitra (Mar–Apr)",
      hi: "भारत में नववर्ष जनवरी नहीं, चैत्र (मार्च–अप्रैल) से शुरू होता है!",
      unlocked: 1,
    },
    {
      image: "gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg",
      es: "Gregoriano: 100% Solar · 365 días (+1 día)",
      en: "Gregorian: 100% Solar · 365 days (+1 leap day)",
      hi: "ग्रेगोरियन: 100% सौर · 365 दिन (+1 लीप दिन)",
      unlocked: 2,
    },
    {
      image: "gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg",
      es: "Bharat: Lunisolar · 354 días + Adhik Maas",
      en: "Bharat: Lunar + Solar · 354 days + extra month",
      hi: "भारत: चंद्र-सौर · 354 दिन + अधिक मास",
      unlocked: 3,
    },
  ];
  const current = shortVisuals[activeIndex];
  const slots = [
    { label: "GREGORIAN", value: "JAN 1", accent: "#1F9D8B" },
    { label: "BHARAT START", value: "CHAITRA", accent: "#E07A3D" },
    { label: "VIKRAM SAMVAT", value: "2083", accent: "#E6A82E" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A" }}>
      {/* Top 50% Visual Stage (1080x960) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 960,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(current.image)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(13,18,26,0.82) 0%, rgba(13,18,26,0.12) 45%, rgba(13,18,26,0.75) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 112,
            left: 44,
            right: 44,
            display: "flex",
            gap: 16,
          }}
        >
          {slots.map((slot, i) => {
            const revealed = i < current.unlocked;
            return (
              <div
                key={slot.label}
                style={{
                  flex: 1,
                  padding: "16px 12px",
                  borderRadius: 18,
                  textAlign: "center",
                  backgroundColor: revealed
                    ? "rgba(13, 18, 26, 0.92)"
                    : "rgba(13, 18, 26, 0.65)",
                  border: `2px solid ${revealed ? slot.accent : "rgba(255,255,255,0.22)"}`,
                }}
              >
                <div
                  style={{
                    fontFamily: BODY_FONT,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#F6D794",
                    letterSpacing: "0.05em",
                  }}
                >
                  {slot.label}
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: HEADING_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: revealed ? "#FFFFFF" : "rgba(255,255,255,0.4)",
                  }}
                >
                  {revealed ? slot.value : "?"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 50% Speaker Placeholder (1080x960) */}
      <div
        style={{
          position: "absolute",
          top: 960,
          left: 0,
          width: 1080,
          height: 960,
          background:
            "radial-gradient(circle at 50% 35%, #1A2433 0%, #0D121A 75%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 64,
          textAlign: "center",
        }}
      >
        <div
          style={{
            padding: "14px 26px",
            borderRadius: 999,
            border: "2px dashed rgba(246, 215, 148, 0.55)",
            fontFamily: BODY_FONT,
            fontSize: 24,
            fontWeight: 700,
            color: "#F6D794",
          }}
        >
          TOMORROW&apos;S RAW FOOTAGE SLOT
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: HEADING_FONT,
            fontSize: 36,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          Maestro Jorge (Gregorian) &amp; Khajan (Bharat)
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: BODY_FONT,
            fontSize: 25,
            color: "#1F9D8B",
          }}
        >
          public/gregorian-vs-indian-calendar/raw.mp4
        </div>
      </div>

      {/* Center Seam Trilingual Micro-Caption Pill */}
      <div
        style={{
          position: "absolute",
          top: 856,
          left: 40,
          right: 40,
          padding: "20px 26px",
          borderRadius: 24,
          backgroundColor: "rgba(13, 18, 26, 0.94)",
          border: "2px solid rgba(230, 168, 46, 0.85)",
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0,0,0,0.55)",
        }}
      >
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 34,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.18,
          }}
        >
          {current.es}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: BODY_FONT,
            fontSize: 22,
            fontWeight: 600,
            color: "#F6D794",
          }}
        >
          {current.en}
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: HINDI_FONT,
            fontSize: 22,
            fontWeight: 600,
            color: "#D6E6F2",
          }}
        >
          {current.hi}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export type ThumbnailStillProps = {
  readonly imagePath: string;
  readonly leftHeadline?: string;
  readonly rightHeadline?: string;
  readonly leftPill?: string;
  readonly rightPill?: string;
};

export const CalendarsThumbnailStill: React.FC<ThumbnailStillProps> = ({
  imagePath,
  leftHeadline,
  rightHeadline,
  leftPill,
  rightPill,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A" }}>
      <Img
        src={staticFile(imagePath)}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {leftHeadline || rightHeadline ? (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 150,
              background:
                "linear-gradient(180deg, rgba(13,18,26,0.92) 0%, rgba(13,18,26,0) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 22,
              left: 36,
              right: 36,
              display: "flex",
              justifyContent: "center",
              alignItems: "baseline",
              gap: 18,
              textShadow: "0 6px 24px rgba(0,0,0,0.85)",
            }}
          >
            <span
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 58,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}
            >
              {leftHeadline}
            </span>
            <span
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 42,
                fontWeight: 800,
                color: "#F6D794",
              }}
            >
              vs.
            </span>
            <span
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 58,
                fontWeight: 800,
                color: "#E6A82E",
                letterSpacing: "-0.01em",
              }}
            >
              {rightHeadline}
            </span>
          </div>
        </>
      ) : null}

      {leftPill ? (
        <div
          style={{
            position: "absolute",
            bottom: 28,
            left: 56,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(13, 18, 26, 0.9)",
            border: "2px solid #1F9D8B",
            fontFamily: HEADING_FONT,
            fontSize: 24,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          {leftPill}
        </div>
      ) : null}

      {rightPill ? (
        <div
          style={{
            position: "absolute",
            bottom: 28,
            right: 56,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(13, 18, 26, 0.9)",
            border: "2px solid #E07A3D",
            fontFamily: HEADING_FONT,
            fontSize: 24,
            fontWeight: 800,
            color: "#F6D794",
          }}
        >
          {rightPill}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
