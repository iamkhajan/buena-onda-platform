import { Video } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
  HtmlInCanvas,
} from "remotion";
import { CALENDARS_CAPTIONS } from "./data/calendars-subtitles";
import { BODY_FONT, HEADING_FONT } from "../../shared/fonts";

/* -------------------------------------------------------------------------- */
/*                      Center-Seam Bilingual Caption Pill                    */
/* -------------------------------------------------------------------------- */

const ShortSeamSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const active = CALENDARS_CAPTIONS.find(
    (c) => currentMs >= c.startMs && currentMs <= c.endMs,
  );
  if (!active) {
    return null;
  }

  const elapsedMs = currentMs - active.startMs;
  const remainingMs = active.endMs - currentMs;
  const opacity = Math.min(
    interpolate(elapsedMs, [0, 110], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(remainingMs, [0, 90], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const isTeacher = active.speaker === "Maestro Jorge";
  const accent = isTeacher ? "#1F9D8B" : "#E07A3D";

  return (
    <div
      style={{
        position: "absolute",
        top: 874,
        left: 34,
        right: 34,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        zIndex: 30,
      }}
    >
      <div
        style={{
          width: "100%",
          backgroundColor: "rgba(12, 16, 22, 0.94)",
          border: `2px solid ${accent}`,
          borderRadius: 22,
          padding: "16px 26px 18px 26px",
          boxShadow: "0 18px 46px rgba(0, 0, 0, 0.65)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 4,
          }}
        >
          <div
            style={{
              width: 9,
              height: 9,
              borderRadius: 999,
              backgroundColor: accent,
            }}
          />
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.78)",
            }}
          >
            {active.speaker}
          </span>
        </div>

        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 34,
            fontWeight: 800,
            lineHeight: 1.18,
            color: "#FFFFFF",
          }}
        >
          {active.es}
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 22,
            fontWeight: 600,
            lineHeight: 1.24,
            color: "#F6D794",
            marginTop: 5,
          }}
        >
          {active.en}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*          Minimal Visual-First Top Stage (Art + Slots + Single Pop-Up)      */
/* -------------------------------------------------------------------------- */

type SlotDef = {
  readonly label: string;
  readonly value: string;
  readonly accent: string;
  readonly unlockSec: number;
};

type StageImageDef = {
  readonly startSec: number;
  readonly endSec: number;
  readonly imagePath: string;
};

type StagePopupDef = {
  readonly startSec: number;
  readonly endSec: number;
  readonly icon: string;
  readonly title: string;
  readonly sub?: string;
  readonly accent: string;
};

const ShortTopVisualStage: React.FC<{
  readonly slots: readonly SlotDef[];
  readonly visuals: readonly StageImageDef[];
  readonly popups: readonly StagePopupDef[];
}> = ({ slots, visuals, popups }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const activeVisual =
    visuals.find((v) => sec >= v.startSec && sec < v.endSec) ??
    visuals[visuals.length - 1];
  const visualAge = Math.max(0, sec - activeVisual.startSec);
  const imgScale = interpolate(visualAge, [0, 12], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activePopup = popups.find((p) => sec >= p.startSec && sec < p.endSec);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 960,
        overflow: "hidden",
        backgroundColor: "#0D121A",
      }}
    >
      {/* Full-bleed animated reference illustration */}
      <Img
        src={staticFile(activeVisual.imagePath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${imgScale}`,
        }}
      />

      {/* Light edge scrim keeping artwork vibrant and clear */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(10,14,22,0.8) 0%, rgba(10,14,22,0.08) 38%, rgba(10,14,22,0.12) 68%, rgba(10,14,22,0.78) 100%)",
        }}
      />

      {/* Top 3-color brand bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          display: "flex",
        }}
      >
        <div style={{ flex: 1, backgroundColor: "#E07A3D" }} />
        <div style={{ flex: 1, backgroundColor: "#1F9D8B" }} />
        <div style={{ flex: 1, backgroundColor: "#E6A82E" }} />
      </div>

      {/* Compact animated mystery unlock slots (below 110px status bar) */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 38,
          right: 38,
          display: "flex",
          gap: 14,
        }}
      >
        {slots.map((slot) => {
          const unlocked = sec >= slot.unlockSec;
          const popScale = unlocked
            ? interpolate(sec - slot.unlockSec, [0, 0.26], [0.86, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.back(1.6)),
              })
            : 1;
          return (
            <div
              key={slot.label}
              style={{
                flex: 1,
                padding: "13px 10px",
                borderRadius: 18,
                textAlign: "center",
                backgroundColor: unlocked
                  ? "rgba(13, 18, 26, 0.92)"
                  : "rgba(13, 18, 26, 0.62)",
                border: `2px solid ${
                  unlocked ? slot.accent : "rgba(255,255,255,0.22)"
                }`,
                scale: `${popScale}`,
              }}
            >
              <div
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  color: "#F6D794",
                }}
              >
                {slot.label}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: HEADING_FONT,
                  fontSize: 27,
                  fontWeight: 800,
                  color: unlocked ? "#FFFFFF" : "rgba(255,255,255,0.38)",
                }}
              >
                {unlocked ? slot.value : "?"}
              </div>
            </div>
          );
        })}
      </div>

      {/* Single crisp animated pop-up badge floating over lower third of visual */}
      {activePopup
        ? (() => {
            const pAge = sec - activePopup.startSec;
            const pRem = activePopup.endSec - sec;
            const pScale = interpolate(pAge, [0, 0.24], [0.74, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.back(1.7)),
            });
            const pOpacity = Math.min(
              interpolate(pAge, [0, 0.14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              interpolate(pRem, [0, 0.14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            );
            return (
              <div
                style={{
                  position: "absolute",
                  bottom: 128,
                  left: 64,
                  right: 64,
                  display: "flex",
                  justifyContent: "center",
                  opacity: pOpacity,
                  scale: `${pScale}`,
                }}
              >
                <div
                  style={{
                    backgroundColor: "rgba(13, 18, 26, 0.92)",
                    border: `3px solid ${activePopup.accent}`,
                    borderRadius: 22,
                    padding: "16px 32px",
                    boxShadow: "0 18px 48px rgba(0, 0, 0, 0.65)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 14,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 42,
                        lineHeight: 1,
                        color: activePopup.accent,
                      }}
                    >
                      {activePopup.icon}
                    </span>
                    <span
                      style={{
                        fontFamily: HEADING_FONT,
                        fontSize: 42,
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: 1.08,
                      }}
                    >
                      {activePopup.title}
                    </span>
                  </div>
                  {activePopup.sub ? (
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: BODY_FONT,
                        fontSize: 23,
                        fontWeight: 700,
                        color: "#F6D794",
                      }}
                    >
                      {activePopup.sub}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })()
        : null}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                     Bottom-Half Speaker Clip Segment                       */
/* -------------------------------------------------------------------------- */

type SplitClipProps = {
  readonly sourceStartSec: number;
  readonly clipDurationSec: number;
};

const SplitShortClipInner: React.FC<SplitClipProps> = ({
  sourceStartSec,
  clipDurationSec,
}) => {
  const { fps } = useVideoConfig();
  const trimBeforeFrames = Math.round(sourceStartSec * fps);
  const clipFrames = Math.round(clipDurationSec * fps);

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 960,
          left: 0,
          width: 1080,
          height: 960,
          overflow: "hidden",
          backgroundColor: "#090D14",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            scale: "1.14",
            translate: "0px 18px",
          }}
        >
          <Video
            name="Speaker Footage (50/50 Bottom 1.0x)"
            src={staticFile(
              "gregorian-vs-indian-calendar/clean-conversation.mp4",
            )}
            trimBefore={trimBeforeFrames}
            durationInFrames={clipFrames}
            objectFit="cover"
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 110,
            background:
              "linear-gradient(180deg, rgba(8,12,18,0.68) 0%, rgba(8,12,18,0) 100%)",
            pointerEvents: "none",
          }}
        />
      </div>

      <HtmlInCanvas
        durationInFrames={1263}
        width={1012}
        height={134}
        style={{ display: "block" }}
      >
        <Sequence
          trimBefore={trimBeforeFrames}
          durationInFrames={clipFrames}
          layout={"none"}
        >
          <ShortSeamSubtitles />
        </Sequence>
      </HtmlInCanvas>
    </>
  );
};

export const SplitShortClip = Interactive.create({
  Component: SplitShortClipInner,
  layout: "absolute-fill",
  schema: {
    sourceStartSec: {
      type: "number",
      default: 0,
      description: "Source start (seconds)",
      hiddenFromList: false,
    },
    clipDurationSec: {
      type: "number",
      default: 10,
      description: "Clip duration (seconds)",
      hiddenFromList: false,
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                  Short 1: New Year in March & Two Calendars                */
/*                  Duration: 42.10s (1263 frames @ 30fps, 1.0x)              */
/* -------------------------------------------------------------------------- */

const SHORT1_SLOTS: readonly SlotDef[] = [
  { label: "AÑO NUEVO", value: "MAR–ABR", accent: "#E07A3D", unlockSec: 4.5 },
  { label: "TRABAJO", value: "GREGORIANO", accent: "#1F9D8B", unlockSec: 11.2 },
  { label: "TRADICIÓN", value: "PANCHANG", accent: "#E6A82E", unlockSec: 19.5 },
];

const SHORT1_VISUALS: readonly StageImageDef[] = [
  { startSec: 0, endSec: 7.7, imagePath: "gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg" },
  { startSec: 7.7, endSec: 16.7, imagePath: "gregorian-vs-indian-calendar/references/03-origins-rome-vs-india.jpg" },
  { startSec: 16.7, endSec: 27.9, imagePath: "gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg" },
  { startSec: 27.9, endSec: 31.1, imagePath: "gregorian-vs-indian-calendar/references/06-diwali-lunar-festivals.jpg" },
  { startSec: 31.1, endSec: 43, imagePath: "gregorian-vs-indian-calendar/references/03-origins-rome-vs-india.jpg" },
];

const SHORT1_POPUPS: readonly StagePopupDef[] = [
  { startSec: 4.5, endSec: 7.6, icon: "🌸", title: "Marzo – Abril", sub: "Primavera · Chaitra", accent: "#E07A3D" },
  { startSec: 11.2, endSec: 16.5, icon: "💼", title: "Gregoriano", sub: "Trabajo diario", accent: "#1F9D8B" },
  { startSec: 19.5, endSec: 27.8, icon: "💍", title: "Panchang", sub: "Bodas · Muhurat", accent: "#E07A3D" },
  { startSec: 27.9, endSec: 31.1, icon: "🪔", title: "DIWALI · HOLI", sub: "Festivales lunares", accent: "#E6A82E" },
];

export const CalendarsShort1NewYear: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A" }}>
      <ShortTopVisualStage
        slots={SHORT1_SLOTS}
        visuals={SHORT1_VISUALS}
        popups={SHORT1_POPUPS}
      />
      <Track name="Short 1 Clips">
        <SplitShortClip
          name="Khajan + Jorge - New Year & Two Calendars"
          from={0}
          durationInFrames={1263}
          sourceStartSec={22.1}
          clipDurationSec={42.1}
        />
      </Track>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*            Short 2: Roman Mythology — Months & Days of the Week            */
/*                  Duration: 56.20s (1686 frames @ 30fps, 1.0x)              */
/* -------------------------------------------------------------------------- */

const SHORT2_SLOTS: readonly SlotDef[] = [
  { label: "ENERO", value: "JANO (2 CARAS)", accent: "#1F9D8B", unlockSec: 15.0 },
  { label: "SEP–DIC", value: "7 · 8 · 9 · 10", accent: "#E6A82E", unlockSec: 30.0 },
  { label: "LUN–VIE", value: "5 PLANETAS", accent: "#E07A3D", unlockSec: 45.0 },
];

const SHORT2_VISUALS: readonly StageImageDef[] = [
  { startSec: 0, endSec: 12.6, imagePath: "gregorian-vs-indian-calendar/references/03-origins-rome-vs-india.jpg" },
  { startSec: 12.6, endSec: 23.0, imagePath: "gregorian-vs-indian-calendar/references/05-month-names-origins.jpg" },
  { startSec: 23.0, endSec: 29.1, imagePath: "gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg" },
  { startSec: 29.1, endSec: 38.7, imagePath: "gregorian-vs-indian-calendar/references/05-month-names-origins.jpg" },
  { startSec: 38.7, endSec: 57, imagePath: "gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg" },
];

// Live popping weekday & month badges synced to exact 1.0x audio
// Clip 2 starts at 38.70s (= source 156.35s):
// Lunes=162.8->45.15s, Martes=166.0->48.35s, Miércoles=168.0->50.35s, Jueves=170.3->52.65s, Viernes=172.05->54.40s
const SHORT2_POPUPS: readonly StagePopupDef[] = [
  { startSec: 13.0, endSec: 22.8, icon: "🏛️", title: "JANO · Enero", sub: "2 caras · Pasado y Futuro", accent: "#1F9D8B" },
  { startSec: 23.1, endSec: 28.9, icon: "🌸", title: "ABRIL · Abrir", sub: "Flores de primavera", accent: "#E6A82E" },
  { startSec: 29.3, endSec: 38.5, icon: "🔢", title: "VII · VIII · IX · X", sub: "Sept · Oct · Nov · Dic", accent: "#E6A82E" },
  { startSec: 45.1, endSec: 48.3, icon: "🌙", title: "LUNES", sub: "→ Luna", accent: "#B8D0EB" },
  { startSec: 48.3, endSec: 50.3, icon: "🔴", title: "MARTES", sub: "→ Marte", accent: "#E07A3D" },
  { startSec: 50.3, endSec: 52.6, icon: "☿", title: "MIÉRCOLES", sub: "→ Mercurio", accent: "#9CC4B2" },
  { startSec: 52.6, endSec: 54.35, icon: "♃", title: "JUEVES", sub: "→ Júpiter", accent: "#E6A82E" },
  { startSec: 54.35, endSec: 56.2, icon: "♀", title: "VIERNES", sub: "→ Venus", accent: "#F29CB8" },
];

export const CalendarsShort2RomanMyths: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A" }}>
      <ShortTopVisualStage
        slots={SHORT2_SLOTS}
        visuals={SHORT2_VISUALS}
        popups={SHORT2_POPUPS}
      />
      <Track name="Short 2 Clips">
        <SplitShortClip
          name="Khajan Asks + Jorge Explains Month Origins"
          from={0}
          durationInFrames={1161}
          sourceStartSec={107.4}
          clipDurationSec={38.7}
        />
        <SplitShortClip
          name="Khajan Asks + Jorge Explains 5 Planet Days"
          from={1161}
          durationInFrames={525}
          sourceStartSec={156.35}
          clipDurationSec={17.5}
        />
      </Track>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*    Short 3: Vikram & Shak Samvat, Adhik Maas & Shifting Diwali (53.1s)     */
/*                  Duration: 53.13s (1594 frames @ 30fps, 1.0x)              */
/* -------------------------------------------------------------------------- */

const SHORT3_SLOTS: readonly SlotDef[] = [
  { label: "ERAS", value: "VIKRAM · SHAK", accent: "#E07A3D", unlockSec: 16.5 },
  { label: "MES EXTRA", value: "ADHIK MAAS", accent: "#E6A82E", unlockSec: 30.5 },
  { label: "DIWALI", value: "CAMBIA FECHA", accent: "#1F9D8B", unlockSec: 39.5 },
];

const SHORT3_VISUALS: readonly StageImageDef[] = [
  { startSec: 0, endSec: 7.0, imagePath: "gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg" },
  { startSec: 7.0, endSec: 14.07, imagePath: "gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg" },
  { startSec: 14.07, endSec: 20.73, imagePath: "gregorian-vs-indian-calendar/references/03-origins-rome-vs-india.jpg" },
  { startSec: 20.73, endSec: 36.23, imagePath: "gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg" },
  { startSec: 36.23, endSec: 54, imagePath: "gregorian-vs-indian-calendar/references/06-diwali-lunar-festivals.jpg" },
];

// Exact 1.0x pop-up beats:
// Clip 2 (Vikram & Shak): 14.07s -> 20.73s (Vikram ~16.6s, Shak ~18.6s)
// Clip 3 (354d + Adhik Maas): 20.73s -> 36.23s
// Clip 4 (Diwali + Jorge): 36.23s -> 53.13s
const SHORT3_POPUPS: readonly StagePopupDef[] = [
  { startSec: 7.2, endSec: 13.9, icon: "🌗", title: "Luna + Sol", sub: "Lunisolar · Panchang", accent: "#E07A3D" },
  { startSec: 16.5, endSec: 18.6, icon: "✨", title: "Vikram Samvat", sub: "2083 · Lunisolar", accent: "#E07A3D" },
  { startSec: 18.6, endSec: 20.7, icon: "🏛️", title: "Shak Samvat", sub: "1948 · Nacional", accent: "#E6A82E" },
  { startSec: 21.2, endSec: 28.5, icon: "🌙", title: "~354 Días", sub: "12 meses lunares", accent: "#E07A3D" },
  { startSec: 29.0, endSec: 36.1, icon: "➕", title: "Adhik Maas", sub: "+1 mes extra cada 2–3 años", accent: "#E6A82E" },
  { startSec: 36.4, endSec: 53.0, icon: "🪔", title: "DIWALI · OCT / NOV", sub: "Fecha lunar · Cambia cada año", accent: "#E6A82E" },
];

export const CalendarsShort3LunisolarDiwali: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A" }}>
      <ShortTopVisualStage
        slots={SHORT3_SLOTS}
        visuals={SHORT3_VISUALS}
        popups={SHORT3_POPUPS}
      />
      <Track name="Short 3 Clips">
        <SplitShortClip
          name="Khajan - Syncing Moon and Sun"
          from={0}
          durationInFrames={422}
          sourceStartSec={190.2}
          clipDurationSec={14.05}
        />
        <SplitShortClip
          name="Khajan - Vikram & Shak Samvat"
          from={422}
          durationInFrames={200}
          sourceStartSec={229.4}
          clipDurationSec={6.65}
        />
        <SplitShortClip
          name="Khajan - 354 Days & Adhik Maas"
          from={622}
          durationInFrames={465}
          sourceStartSec={251.8}
          clipDurationSec={15.5}
        />
        <SplitShortClip
          name="Khajan Diwali + Jorge Realization"
          from={1087}
          durationInFrames={507}
          sourceStartSec={287.7}
          clipDurationSec={16.9}
        />
      </Track>
    </AbsoluteFill>
  );
};
