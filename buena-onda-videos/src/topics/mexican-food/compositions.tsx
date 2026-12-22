import React from "react";
import { AbsoluteFill, Composition, Folder } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../../shared/fonts";

const MexicanFoodPlaceholder: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0D121A",
        color: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 64,
          fontWeight: 800,
          marginBottom: 20,
        }}
      >
        La Comida Mexicana
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 30,
          color: "#F6D794",
        }}
      >
        Drop source video into public/mexican-food/ and start building in src/topics/mexican-food/
      </div>
    </AbsoluteFill>
  );
};

export const MexicanFoodCompositions: React.FC = () => {
  return (
    <Folder name="MexicanFood">
      <Composition
        id="MexicanFood-LongForm-16x9"
        component={MexicanFoodPlaceholder}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
