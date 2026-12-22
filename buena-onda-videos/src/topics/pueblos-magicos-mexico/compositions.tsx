import React from "react";
import { AbsoluteFill, Composition, Folder } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../../shared/fonts";

const PueblosMagicosMexicoPlaceholder: React.FC = () => {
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
        Pueblos Mágicos en Navidad: México vs. Bharat
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 30,
          color: "#F6D794",
        }}
      >
        Drop source video into public/pueblos-magicos-mexico/ and start building in src/topics/pueblos-magicos-mexico/
      </div>
    </AbsoluteFill>
  );
};

export const PueblosMagicosMexicoCompositions: React.FC = () => {
  return (
    <Folder name="PueblosMagicosMexico">
      <Composition
        id="PueblosMagicosMexico-LongForm-16x9"
        component={PueblosMagicosMexicoPlaceholder}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
