import { Audio, Video } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, HEADING_FONT, HINDI_FONT } from "../../shared/fonts";
import {
  AudioFirstNoirReveal,
  FullScreenBrollCutaway,
} from "./components/HindiSpanishVisuals";
import { REFERENCE_IMAGES, SCENES, TOPIC_THEME } from "./data/scenes";
import {
  COLD_OPEN_FRAMES,
  INTRO_SHORTS_FRAMES,
  INTRO_SHORTS_TRIM_FRAMES,
  MAIN_FRAMES,
  secToFrames,
  TRANSITION_COLD_TO_INTRO,
  TRANSITION_INTRO_TO_MAIN,
} from "./data/timeline";

const COLD_OPEN_VIDEO = "hindi-spanish-1/cold-open-tight.mp4";
const MAIN_VIDEO = "hindi-spanish-1/main-tight.mp4";
const AMBIENT_BED_AUDIO = "hindi-spanish-1/ambient-bed.mp3";
const INTRO_SHORTS_VIDEO = "brand/Introduction-shorts.mp4";

/* -------------------------------------------------------------------------- */
/*          Cold Open Top-Half Teaser (Revealed after Noir Opening)           */
/* -------------------------------------------------------------------------- */

const ColdOpenHindiTopStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const imgScale = interpolate(frame, [0, COLD_OPEN_FRAMES], [1.02, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(sec * Math.PI * 1.4) * 5;
  const cardScale = interpolate(sec, [1.85, 2.2], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 960,
        overflow: "hidden",
        backgroundColor: TOPIC_THEME.backdrop,
      }}
    >
      <Img
        src={staticFile(REFERENCE_IMAGES.beyondControl)}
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
            "linear-gradient(180deg, rgba(7,10,15,0.82) 0%, rgba(7,10,15,0.44) 48%, rgba(7,10,15,0.86) 100%)",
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
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.terracottaAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.tealAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.goldAccent }} />
      </div>

      {/* Top series pill */}
      <div
        style={{
          position: "absolute",
          top: 122,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            backgroundColor: TOPIC_THEME.cardBg,
            border: `2px solid ${TOPIC_THEME.terracottaAccent}`,
            borderRadius: 999,
            padding: "10px 28px",
            fontFamily: HEADING_FONT,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: TOPIC_THEME.subtitleColor,
          }}
        >
          BUENA ONDA · ESPAÑOL ↔ HINDI
        </div>
      </div>

      {/* Hindi Teaser Card */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "center",
          scale: `${cardScale}`,
          translate: `0px ${floatY}px`,
        }}
      >
        <div
          style={{
            width: "100%",
            backgroundColor: TOPIC_THEME.cardBg,
            border: `3px solid ${TOPIC_THEME.terracottaAccent}`,
            borderRadius: 30,
            padding: "40px 44px",
            textAlign: "center",
            boxShadow: "0 28px 68px rgba(0, 0, 0, 0.62)",
          }}
        >
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: TOPIC_THEME.terracottaAccent,
              marginBottom: 14,
            }}
          >
            HINDI · TEASER
          </div>
          <div
            style={{
              fontFamily: HINDI_FONT,
              fontSize: 52,
              fontWeight: 800,
              color: TOPIC_THEME.titleColor,
              lineHeight: 1.18,
            }}
          >
            “पिक्चर अभी बाकी है, मेरे दोस्त!”
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: BODY_FONT,
              fontSize: 27,
              fontWeight: 600,
              color: TOPIC_THEME.subtitleColor,
            }}
          >
            Picture abhi baaki hai, mere dost
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*          Top-Half Smooth Crossfading B-Roll Stage (Main Video)             */
/* -------------------------------------------------------------------------- */

type TimedShortScene = {
  readonly id: string;
  readonly startSec: number;
  readonly endSec: number;
  readonly imagePath: string;
  readonly badge: string;
  readonly title: string;
  readonly sub: string;
  readonly accent: string;
  readonly useHindiFont?: boolean;
};

const SHORT_BROLL_SCENES: readonly TimedShortScene[] = [
  {
    id: SCENES.question.id,
    startSec: 0.0,
    endSec: 2.0,
    imagePath: SCENES.question.imagePath,
    badge: SCENES.question.badge,
    title: "¿Qué quiere decir?",
    sub: SCENES.question.subtitle,
    accent: SCENES.question.accentColor,
  },
  {
    id: SCENES.beyondControl.id,
    startSec: 2.0,
    endSec: 7.5,
    imagePath: SCENES.beyondControl.imagePath,
    badge: SCENES.beyondControl.badge,
    title: "Fuera de Control",
    sub: SCENES.beyondControl.subtitle,
    accent: SCENES.beyondControl.accentColor,
  },
  {
    id: SCENES.publishVideo.id,
    startSec: 7.5,
    endSec: 12.95,
    imagePath: SCENES.publishVideo.imagePath,
    badge: SCENES.publishVideo.badge,
    title: SCENES.publishVideo.title,
    sub: SCENES.publishVideo.subtitle,
    accent: SCENES.publishVideo.accentColor,
  },
  {
    id: SCENES.noInternetPower.id,
    startSec: 12.95,
    endSec: 18.9,
    imagePath: SCENES.noInternetPower.imagePath,
    badge: SCENES.noInternetPower.badge,
    title: SCENES.noInternetPower.title,
    sub: SCENES.noInternetPower.subtitle,
    accent: SCENES.noInternetPower.accentColor,
  },
  {
    id: SCENES.positiveMindset.id,
    startSec: 18.9,
    endSec: 23.9,
    imagePath: SCENES.positiveMindset.imagePath,
    badge: SCENES.positiveMindset.badge,
    title: "Mente Positiva",
    sub: SCENES.positiveMindset.subtitle,
    accent: SCENES.positiveMindset.accentColor,
  },
  {
    id: SCENES.murphysLawHindi.id,
    startSec: 23.9,
    endSec: 28.0,
    imagePath: SCENES.murphysLawHindi.imagePath,
    badge: SCENES.murphysLawHindi.badge,
    title: SCENES.murphysLawHindi.title,
    sub: SCENES.murphysLawHindi.subtitle,
    accent: SCENES.murphysLawHindi.accentColor,
    useHindiFont: true,
  },
];

type UnlockSlot = {
  readonly label: string;
  readonly value: string;
  readonly accent: string;
  readonly unlockSec: number;
};

const SHORT_SLOTS: readonly UnlockSlot[] = [
  { label: "01", value: "CONTROL", accent: TOPIC_THEME.tealAccent, unlockSec: 2.0 },
  { label: "02", value: "EJEMPLO", accent: TOPIC_THEME.goldAccent, unlockSec: 7.5 },
  { label: "03", value: "HINDI", accent: TOPIC_THEME.terracottaAccent, unlockSec: 23.9 },
];

const BROLL_CROSSFADE_SEC = 0.45;

const MainBrollTopStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const artworkLayers = [
    { path: REFERENCE_IMAGES.beyondControl, startSec: 0.0, endSec: 7.5 },
    { path: REFERENCE_IMAGES.publishVideo, startSec: 7.5, endSec: 12.95 },
    { path: REFERENCE_IMAGES.noInternetPower, startSec: 12.95, endSec: 18.9 },
    { path: REFERENCE_IMAGES.positiveMindset, startSec: 18.9, endSec: 23.9 },
    { path: REFERENCE_IMAGES.murphysLawHindi, startSec: 23.9, endSec: 28.0 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 960,
        overflow: "hidden",
        backgroundColor: TOPIC_THEME.backdrop,
      }}
    >
      {/* Smooth crossfading B-roll layers */}
      {artworkLayers.map((layer, index) => {
        const fadeIn =
          index === 0
            ? 1
            : interpolate(
                sec,
                [
                  layer.startSec - BROLL_CROSSFADE_SEC * 0.5,
                  layer.startSec + BROLL_CROSSFADE_SEC * 0.5,
                ],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.inOut(Easing.cubic),
                },
              );
        const fadeOut =
          index === artworkLayers.length - 1
            ? 1
            : interpolate(
                sec,
                [
                  layer.endSec - BROLL_CROSSFADE_SEC * 0.5,
                  layer.endSec + BROLL_CROSSFADE_SEC * 0.5,
                ],
                [1, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.inOut(Easing.cubic),
                },
              );
        const layerOpacity = Math.min(fadeIn, fadeOut);
        if (layerOpacity <= 0.005) {
          return null;
        }
        const layerScale = interpolate(
          sec,
          [layer.startSec, layer.endSec],
          [1.0, 1.1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
        return (
          <Img
            key={layer.path}
            src={staticFile(layer.path)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: layerOpacity,
              scale: `${layerScale}`,
            }}
          />
        );
      })}

      {/* Soft top & bottom scrim */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(7,10,15,0.78) 0%, rgba(7,10,15,0.06) 36%, rgba(7,10,15,0.1) 66%, rgba(7,10,15,0.82) 100%)",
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
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.terracottaAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.tealAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.goldAccent }} />
      </div>

      {/* Compact animated progress slots */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 42,
          right: 42,
          display: "flex",
          gap: 14,
        }}
      >
        {SHORT_SLOTS.map((slot) => {
          const unlocked = sec >= slot.unlockSec;
          const popScale = unlocked
            ? interpolate(sec - slot.unlockSec, [0, 0.28], [0.86, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.back(1.5)),
              })
            : 1;
          return (
            <div
              key={slot.label}
              style={{
                flex: 1,
                padding: "12px 10px",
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
                  letterSpacing: "0.06em",
                  color: TOPIC_THEME.subtitleColor,
                }}
              >
                {slot.label}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: HEADING_FONT,
                  fontSize: 25,
                  fontWeight: 800,
                  color: unlocked
                    ? TOPIC_THEME.titleColor
                    : "rgba(255,255,255,0.38)",
                }}
              >
                {unlocked ? slot.value : "?"}
              </div>
            </div>
          );
        })}
      </div>

      {/* Smoothly fading concept pills */}
      {SHORT_BROLL_SCENES.map((scene) => {
        const enterOpacity = interpolate(
          sec,
          [scene.startSec, scene.startSec + 0.24],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          },
        );
        const exitOpacity = interpolate(
          sec,
          [scene.endSec - 0.22, scene.endSec],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.in(Easing.cubic),
          },
        );
        const opacity = Math.min(enterOpacity, exitOpacity);
        if (opacity <= 0.01) {
          return null;
        }
        const enterY = interpolate(
          sec,
          [scene.startSec, scene.startSec + 0.28],
          [18, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          },
        );
        return (
          <div
            key={scene.id}
            style={{
              position: "absolute",
              bottom: 54,
              left: 52,
              right: 52,
              display: "flex",
              justifyContent: "center",
              opacity,
              translate: `0px ${enterY}px`,
            }}
          >
            <div
              style={{
                backgroundColor: TOPIC_THEME.cardBg,
                border: `2.5px solid ${scene.accent}`,
                borderRadius: 24,
                padding: "18px 34px",
                boxShadow: "0 18px 48px rgba(0, 0, 0, 0.62)",
                textAlign: "center",
                maxWidth: 960,
              }}
            >
              <div
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: scene.accent,
                  marginBottom: 6,
                }}
              >
                {scene.badge}
              </div>
              <div
                style={{
                  fontFamily: scene.useHindiFont ? HINDI_FONT : HEADING_FONT,
                  fontSize: scene.useHindiFont ? 36 : 42,
                  fontWeight: 800,
                  color: TOPIC_THEME.titleColor,
                  lineHeight: 1.15,
                }}
              >
                {scene.title}
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontFamily: BODY_FONT,
                  fontSize: 22,
                  fontWeight: 600,
                  color: TOPIC_THEME.subtitleColor,
                }}
              >
                {scene.sub}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                      Bottom-Half Speaker Crop + Seam                       */
/* -------------------------------------------------------------------------- */

const BottomSpeakerFrame: React.FC<{
  readonly src: string;
  readonly durationInFrames: number;
  readonly name: string;
}> = ({ src, durationInFrames, name }) => (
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
          scale: "1.04",
          transformOrigin: "50% 42%",
        }}
      >
        <Video
          name={name}
          src={staticFile(src)}
          durationInFrames={durationInFrames}
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
            objectPosition: "50% 36%",
          }}
        />
      </div>
    </div>

    {/* Clean 3-color center seam divider */}
    <div
      style={{
        position: "absolute",
        top: 956,
        left: 0,
        right: 0,
        height: 8,
        display: "flex",
        zIndex: 20,
        boxShadow: "0 0 22px rgba(0, 0, 0, 0.7)",
      }}
    >
      <div style={{ flex: 1, backgroundColor: TOPIC_THEME.terracottaAccent }} />
      <div style={{ flex: 1, backgroundColor: TOPIC_THEME.tealAccent }} />
      <div style={{ flex: 1, backgroundColor: TOPIC_THEME.goldAccent }} />
    </div>
  </>
);

/* -------------------------------------------------------------------------- */
/*                      YouTube Short 9:16 Composition                        */
/* -------------------------------------------------------------------------- */

/**
 * Short-Form 9:16 YouTube Short (1080x1920 @ 30fps, 39.3s).
 * MasterClass-inspired opening:
 *   1. Audio-first dark noir full-screen 9:16 reveal -> illustration rises -> dissolves to
 *      Khajan in 50/50 split-screen.
 *   2. Native vertical Buena Onda Shorts Intro Bumper with smooth cross-dissolves.
 *   3. 50/50 split-screen Main Discussion with smooth B-roll crossfades + 2 full-screen
 *      editorial B-roll visual punches (zero running subtitles).
 */
const HindiSpanishShortInner: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOPIC_THEME.backdrop }}>
      <TransitionSeries name="Hindi Spanish Short">
        {/* 01: Audio-First Noir Full-Screen Hook -> Dissolve to Split-Screen Teaser */}
        <TransitionSeries.Sequence
          name="01 - Audio-First Cold Open"
          durationInFrames={COLD_OPEN_FRAMES}
        >
          {/* Underlying 50/50 split-screen (revealed cleanly once Noir opening dissolves at ~2.1s) */}
          <ColdOpenHindiTopStage />
          <BottomSpeakerFrame
            name="Cold Open Speaker Footage"
            src={COLD_OPEN_VIDEO}
            durationInFrames={COLD_OPEN_FRAMES}
          />

          {/* Subtle ambient synth pad from frame 0 */}
          <Audio
            name="Cold Open Ambient Pad"
            src={staticFile(AMBIENT_BED_AUDIO)}
            volume={(f) =>
              Math.min(
                interpolate(f, [0, 14], [0.22, 0.52], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                interpolate(
                  f,
                  [COLD_OPEN_FRAMES - 18, COLD_OPEN_FRAMES],
                  [0.52, 0.25],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                ),
              )
            }
          />

          {/* Full-screen 9:16 dark noir -> illustration rises over Jorge's voice -> dissolves to Khajan */}
          <Track name="Cold Open Noir Reveal">
            <AudioFirstNoirReveal
              name="Noir Opening 9x16 - Audio Leads Illustration"
              durationInFrames={secToFrames(2.12)}
              imagePath={REFERENCE_IMAGES.beyondControl}
              eyebrow="BUENA ONDA · ESPAÑOL ↔ HINDI"
              phrase="“Lo que ha de pasar, pasará.”"
              subtitle=""
              accentColor={TOPIC_THEME.tealAccent}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              isVertical={true}
            />
          </Track>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_COLD_TO_INTRO })}
        />

        {/* 02: Native Vertical Buena Onda Intro Bumper */}
        <TransitionSeries.Sequence
          name="02 - Buena Onda Shorts Intro"
          durationInFrames={INTRO_SHORTS_FRAMES}
        >
          <Video
            name="Introduction Shorts Bumper"
            src={staticFile(INTRO_SHORTS_VIDEO)}
            trimBefore={INTRO_SHORTS_TRIM_FRAMES}
            durationInFrames={INTRO_SHORTS_FRAMES}
            volume={(f) =>
              Math.min(
                interpolate(f, [0, 12], [0.35, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                interpolate(
                  f,
                  [INTRO_SHORTS_FRAMES - 18, INTRO_SHORTS_FRAMES],
                  [1, 0],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                ),
              )
            }
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_INTRO_TO_MAIN })}
        />

        {/* 03: Main Discussion (50/50 Split + Full-Screen Visual Punches) */}
        <TransitionSeries.Sequence
          name="03 - Main Discussion B-Roll"
          durationInFrames={MAIN_FRAMES}
        >
          <MainBrollTopStage />
          <BottomSpeakerFrame
            name="Main Discussion Speaker Footage"
            src={MAIN_VIDEO}
            durationInFrames={MAIN_FRAMES}
          />

          {/* Dramatic full-screen 9:16 editorial B-roll punches over continuing voiceover */}
          <Track name="Full-Screen B-Roll Punches">
            <FullScreenBrollCutaway
              name="Full-Screen Punch - Power Outage"
              from={secToFrames(14.8)}
              durationInFrames={secToFrames(3.6)}
              imagePath={SCENES.noInternetPower.imagePath}
              badge={SCENES.noInternetPower.badge}
              title={SCENES.noInternetPower.title}
              subtitle={SCENES.noInternetPower.subtitle}
              accentColor={SCENES.noInternetPower.accentColor}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={false}
              isVertical={true}
            />
            <FullScreenBrollCutaway
              name="Full-Screen Punch - Murphy's Law Hindi"
              from={secToFrames(25.35)}
              durationInFrames={MAIN_FRAMES - secToFrames(25.35)}
              imagePath={SCENES.murphysLawHindi.imagePath}
              badge={SCENES.murphysLawHindi.badge}
              title={SCENES.murphysLawHindi.title}
              subtitle={SCENES.murphysLawHindi.subtitle}
              accentColor={SCENES.murphysLawHindi.accentColor}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={true}
              isVertical={true}
            />
          </Track>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

export const HindiSpanishShort = Interactive.create({
  Component: HindiSpanishShortInner,
  layout: "absolute-fill",
});
