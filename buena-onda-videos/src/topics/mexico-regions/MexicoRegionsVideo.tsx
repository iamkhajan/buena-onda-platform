import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import { useVideoConfig } from "remotion";
import { IntroCard } from "./components/IntroCard";
import { OutroCard } from "./components/OutroCard";
import { ConversationSource } from "./ConversationSource";

export const MexicoRegionsVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <TransitionSeries name="YouTube Long-Form Edit">
      <TransitionSeries.Sequence name="Intro Title Card" durationInFrames={Math.round(4.5 * fps)}>
        <IntroCard
          name="Intro Card"
          eyebrow="CONVERSACIÓN EN ESPAÑOL · SPANISH CONVERSATION"
          titleEs="Las 3 Regiones de México"
          titleEn="The 3 Regions of Mexico"
          subtitle="Con Maestro Jorge Ambriz y Khajan Pandey · Subtítulos bilingües"
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 18 })}
      />

      {/* Trimmed at 2.5s to cleanly skip the opening "grabando, toma dos" slate */}
      <TransitionSeries.Sequence
        name="Main Conversation"
        trimBefore={Math.round(2.5 * fps)}
        durationInFrames={Math.round(199.3 * fps)}
      >
        <ConversationSource name="Conversation Source" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 21 })}
      />

      <TransitionSeries.Sequence name="Outro Recap Card" durationInFrames={Math.round(6 * fps)}>
        <OutroCard
          name="Outro Card"
          titleEs="Un país diverso, una sola identidad"
          titleEn="One diverse country, one shared identity"
          closingNoteEs="¡Gracias por ver! Suscríbete para más español real."
          closingNoteEn="Thanks for watching! Subscribe for more real Spanish conversations."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
