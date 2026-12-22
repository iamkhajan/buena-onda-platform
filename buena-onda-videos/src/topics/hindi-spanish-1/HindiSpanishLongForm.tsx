import { Audio, Video } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  staticFile,
  Track,
} from "remotion";
import { SpeakerLowerThird } from "../../shared/components/SpeakerLowerThird";
import {
  AudioFirstNoirReveal,
  FloatingPhraseOverlay,
  FullScreenBrollCutaway,
  HindiSpanishOutroCard,
} from "./components/HindiSpanishVisuals";
import { REFERENCE_IMAGES, SCENES, TOPIC_THEME } from "./data/scenes";
import {
  COLD_OPEN_FRAMES,
  INTRO_LONG_FRAMES,
  INTRO_LONG_TRIM_FRAMES,
  MAIN_FRAMES,
  OUTRO_LONG_FRAMES,
  secToFrames,
  TRANSITION_COLD_TO_INTRO,
  TRANSITION_INTRO_TO_MAIN,
  TRANSITION_MAIN_TO_OUTRO,
} from "./data/timeline";

const COLD_OPEN_VIDEO = "hindi-spanish-1/cold-open-tight.mp4";
const MAIN_VIDEO = "hindi-spanish-1/main-tight.mp4";
const AMBIENT_BED_AUDIO = "hindi-spanish-1/ambient-bed.mp3";
const INTRO_LONG_VIDEO = "brand/Introduction-long.mp4";

const ConversationVignette: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      background:
        "linear-gradient(180deg, rgba(7,10,15,0.34) 0%, rgba(7,10,15,0) 18%, rgba(7,10,15,0) 74%, rgba(7,10,15,0.58) 100%)",
    }}
  />
);

/**
 * Long-Form 16:9 YouTube Composition (1920x1080 @ 30fps, 42.6s).
 * MasterClass-inspired structure:
 *   1. Audio-First Noir Cold Open: Ambient synth + Jorge's voice lead from darkness while
 *      the editorial illustration rises cinematically, dissolving into Khajan on camera.
 *   2. Buena Onda 3D Keyboard Intro Bumper with smooth TransitionSeries cross-dissolves.
 *   3. Main Conversation alternating between clean speakers on camera and full-screen
 *      editorial B-roll cutaways over continuous voiceover (zero running subtitles).
 *   4. Branded Recap Outro Card with subtle ambient swell.
 */
const HindiSpanishLongFormInner: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOPIC_THEME.backdrop }}>
      <TransitionSeries name="Hindi Spanish Long-Form">
        {/* 01: Audio-First Cold Open -> Illustration Rise -> Speaker Reveal */}
        <TransitionSeries.Sequence
          name="01 - Audio-First Cold Open"
          durationInFrames={COLD_OPEN_FRAMES}
        >
          {/* Underlying cold-open footage (audio plays continuously from frame 0) */}
          <Video
            name="Cold Open Footage"
            src={staticFile(COLD_OPEN_VIDEO)}
            durationInFrames={COLD_OPEN_FRAMES}
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
          <ConversationVignette />

          {/* Subtle cinematic ambient synth pad starting on frame 0 */}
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

          {/* Audio leads on dark noir -> illustration rises -> dissolves to Khajan at 1.96s */}
          <Track name="Cold Open Visuals">
            <AudioFirstNoirReveal
              name="Noir Opening - Audio Leads Illustration"
              durationInFrames={secToFrames(2.12)}
              imagePath={REFERENCE_IMAGES.beyondControl}
              eyebrow="BUENA ONDA · ESPAÑOL ↔ HINDI"
              phrase="“Lo que ha de pasar, pasará.”"
              subtitle=""
              accentColor={TOPIC_THEME.tealAccent}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              isVertical={false}
            />
            <FloatingPhraseOverlay
              name="Hook - Picture abhi baaki hai"
              from={secToFrames(2.14)}
              durationInFrames={COLD_OPEN_FRAMES - secToFrames(2.14)}
              eyebrow="HINDI · TEASER"
              phrase="“पिक्चर अभी बाकी है, मेरे दोस्त!”"
              secondaryLine="Picture abhi baaki hai, mere dost"
              accentColor={TOPIC_THEME.terracottaAccent}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={true}
              align="bottom-center"
            />
          </Track>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_COLD_TO_INTRO })}
        />

        {/* 02: Buena Onda Brand Intro Bumper */}
        <TransitionSeries.Sequence
          name="02 - Buena Onda Brand Intro"
          durationInFrames={INTRO_LONG_FRAMES}
        >
          <Video
            name="Introduction Long Bumper"
            src={staticFile(INTRO_LONG_VIDEO)}
            trimBefore={INTRO_LONG_TRIM_FRAMES}
            durationInFrames={INTRO_LONG_FRAMES}
            volume={(f) =>
              Math.min(
                interpolate(f, [0, 12], [0.35, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                interpolate(
                  f,
                  [INTRO_LONG_FRAMES - 18, INTRO_LONG_FRAMES],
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

        {/* 03: Main Discussion (Speakers + Full-Screen Editorial B-Roll Cutaways) */}
        <TransitionSeries.Sequence
          name="03 - Main Discussion"
          durationInFrames={MAIN_FRAMES}
        >
          <Video
            name="Main Discussion Footage"
            src={staticFile(MAIN_VIDEO)}
            durationInFrames={MAIN_FRAMES}
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
          <ConversationVignette />

          {/* Full-screen editorial B-roll cutaways over continuous voiceover */}
          <Track name="Full-Screen B-Roll Cutaways">
            <FullScreenBrollCutaway
              name="Cutaway 01 - Beyond Control"
              from={secToFrames(4.25)}
              durationInFrames={secToFrames(3.25)}
              imagePath={SCENES.beyondControl.imagePath}
              badge={SCENES.beyondControl.badge}
              title={SCENES.beyondControl.title}
              subtitle={SCENES.beyondControl.subtitle}
              accentColor={SCENES.beyondControl.accentColor}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={false}
              isVertical={false}
            />
            <FullScreenBrollCutaway
              name="Cutaway 02 - Publish Video"
              from={secToFrames(9.55)}
              durationInFrames={secToFrames(3.4)}
              imagePath={SCENES.publishVideo.imagePath}
              badge={SCENES.publishVideo.badge}
              title={SCENES.publishVideo.title}
              subtitle={SCENES.publishVideo.subtitle}
              accentColor={SCENES.publishVideo.accentColor}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={false}
              isVertical={false}
            />
            <FullScreenBrollCutaway
              name="Cutaway 03 - No Internet or Power"
              from={secToFrames(14.8)}
              durationInFrames={secToFrames(4.05)}
              imagePath={SCENES.noInternetPower.imagePath}
              badge={SCENES.noInternetPower.badge}
              title={SCENES.noInternetPower.title}
              subtitle={SCENES.noInternetPower.subtitle}
              accentColor={SCENES.noInternetPower.accentColor}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={false}
              isVertical={false}
            />
            <FullScreenBrollCutaway
              name="Cutaway 04 - Positive Mindset"
              from={secToFrames(18.9)}
              durationInFrames={secToFrames(2.65)}
              imagePath={SCENES.positiveMindset.imagePath}
              badge={SCENES.positiveMindset.badge}
              title={SCENES.positiveMindset.title}
              subtitle={SCENES.positiveMindset.subtitle}
              accentColor={SCENES.positiveMindset.accentColor}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={false}
              isVertical={false}
            />
            <FullScreenBrollCutaway
              name="Cutaway 05 - Murphy's Law (Hindi)"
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
              isVertical={false}
            />
          </Track>

          {/* Speaker Lower-Thirds (shown while speakers are on camera) */}
          <Track name="Speaker Lower Thirds">
            <SpeakerLowerThird
              name="Lower Third - Maestro Jorge"
              from={secToFrames(0.95)}
              durationInFrames={secToFrames(1.25)}
              speakerName="Jorge Ambriz"
              roleEs="Maestro de Español"
              roleEn="Spanish Teacher · Buena Onda"
              accentColor={TOPIC_THEME.tealAccent}
              style={{ bottom: 64 }}
            />
            <SpeakerLowerThird
              name="Lower Third - Khajan Pandey"
              from={secToFrames(2.2)}
              durationInFrames={secToFrames(2.05)}
              speakerName="Khajan Pandey"
              roleEs="Estudiante de Español"
              roleEn="Hindi ↔ Español · Buena Onda"
              accentColor={TOPIC_THEME.terracottaAccent}
              style={{ bottom: 64 }}
            />
          </Track>

          {/* Minimal Kinetic Callouts on Camera Beats */}
          <Track name="Key Phrase Animations">
            <FloatingPhraseOverlay
              name="Callout - Opening Question"
              from={secToFrames(0.15)}
              durationInFrames={secToFrames(1.95)}
              eyebrow={SCENES.question.badge}
              phrase={SCENES.question.title}
              secondaryLine={SCENES.question.subtitle}
              accentColor={SCENES.question.accentColor}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={false}
              align="left"
            />
            <FloatingPhraseOverlay
              name="Callout - Refrain"
              from={secToFrames(22.15)}
              durationInFrames={secToFrames(1.75)}
              eyebrow="ESPAÑOL · RESUMEN"
              phrase="“Lo que ha de pasar, pasará.”"
              secondaryLine=""
              accentColor={TOPIC_THEME.goldAccent}
              titleColor={TOPIC_THEME.titleColor}
              subtitleColor={TOPIC_THEME.subtitleColor}
              useHindiFont={false}
              align="bottom-center"
            />
          </Track>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_MAIN_TO_OUTRO })}
        />

        {/* 04: Outro Recap Card with soft ambient swell */}
        <TransitionSeries.Sequence
          name="04 - Outro Recap Card"
          durationInFrames={OUTRO_LONG_FRAMES}
        >
          <HindiSpanishOutroCard
            name="Hindi Spanish Outro Card"
            spanishPhrase="“Lo que ha de pasar, pasará.”"
            hindiDevanagari="“जो गलत हो सकता है, वो गलत हो के ही रहेगा।”"
            hindiTranslit="Jo galat ho sakta hai, woh galat ho ke hi rahega."
            ctaLine="Maestro Jorge Ambriz & Khajan Pandey · Buena Onda Spanish"
            titleColor={TOPIC_THEME.titleColor}
            subtitleColor={TOPIC_THEME.subtitleColor}
          />
          <Audio
            name="Outro Ambient Swell"
            src={staticFile(AMBIENT_BED_AUDIO)}
            volume={0.42}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

export const HindiSpanishLongForm = Interactive.create({
  Component: HindiSpanishLongFormInner,
  layout: "absolute-fill",
});
