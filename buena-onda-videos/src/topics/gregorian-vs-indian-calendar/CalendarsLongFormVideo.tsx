import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import { useVideoConfig } from "remotion";
import { CalendarsConversationSource } from "./CalendarsConversationSource";
import {
  CalendarsIntroCard,
  CalendarsOutroCard,
} from "./components/CalendarsVisuals";

/**
 * Total duration at 30fps (original 1.0x natural speaking speed):
 * Intro (135f) + Main (9786f) + Outro (180f) - Fade1 (18f) - Fade2 (21f) = 10062 frames (~5:35.4)
 */
export const CalendarsLongFormVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <TransitionSeries name="Gregorian vs Bharat Long-Form">
      <TransitionSeries.Sequence
        name="Intro Title Card"
        durationInFrames={Math.round(4.5 * fps)}
      >
        <CalendarsIntroCard
          name="Calendars Intro Card"
          eyebrow="BUENA ONDA · ESPAÑOL REAL"
          titleEs="Dos Calendarios, Dos Mundos"
          titleEn="Gregorian vs. Bharat's Panchang"
          subtitle="Maestro Jorge Ambriz & Khajan Pandey"
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 18 })}
      />

      <TransitionSeries.Sequence
        name="Main Conversation (Clean 1.0x)"
        durationInFrames={9786}
      >
        <CalendarsConversationSource name="Calendars Conversation Source" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 21 })}
      />

      <TransitionSeries.Sequence
        name="Outro Recap Card"
        durationInFrames={Math.round(6 * fps)}
      >
        <CalendarsOutroCard
          name="Calendars Outro Card"
          titleEs="Dos calendarios, un mismo cielo"
          titleEn="Two calendars, one shared sky"
          closingNoteEs="¡Síguenos en Buena Onda!"
          closingNoteEn="Follow Buena Onda for more Spanish conversations."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
