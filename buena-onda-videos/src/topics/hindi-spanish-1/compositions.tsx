import React from "react";
import { Composition, Folder } from "remotion";
import {
  FPS,
  LONG_FORM_TOTAL_FRAMES,
  SHORT_TOTAL_FRAMES,
} from "./data/timeline";
import { HindiSpanishLongForm } from "./HindiSpanishLongForm";
import { HindiSpanishShort } from "./HindiSpanishShort";

export const HindiSpanish1Compositions: React.FC = () => {
  return (
    <Folder name="HindiSpanish1">
      <Composition
        id="HindiSpanish1-LongForm-16x9"
        component={HindiSpanishLongForm}
        durationInFrames={LONG_FORM_TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />

      <Folder name="Shorts">
        <Composition
          id="HindiSpanish1-Short-9x16"
          component={HindiSpanishShort}
          durationInFrames={SHORT_TOTAL_FRAMES}
          fps={FPS}
          width={1080}
          height={1920}
        />
      </Folder>
    </Folder>
  );
};
