import React from "react";
import { Composition, Folder } from "remotion";
import { IntroCard } from "./components/IntroCard";
import { MexicoRegionPanel } from "./components/MexicoRegionPanel";
import { OutroCard } from "./components/OutroCard";
import { ConversationSource } from "./ConversationSource";
import { MexicoRegionsVideo } from "./MexicoRegionsVideo";
import {
  Short1ZonaNorte,
  Short2CentroVsSureste,
  Short3GeografiaYCDMX,
} from "./ShortsCompositions";

export const MexicoRegionsCompositions: React.FC = () => {
  return (
    <Folder name="MexicoRegions">
      <Composition
        id="MexicoRegions"
        component={MexicoRegionsVideo}
        durationInFrames={6255}
        fps={30}
        width={1920}
        height={1080}
      />

      <Folder name="Shorts">
        <Composition
          id="Short1-ZonaNorte"
          component={Short1ZonaNorte}
          durationInFrames={1439}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Short2-CentroVsSureste"
          component={Short2CentroVsSureste}
          durationInFrames={1709}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Short3-GeografiaYCDMX"
          component={Short3GeografiaYCDMX}
          durationInFrames={1686}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="Scenes">
        <Composition
          id="IntroCard"
          component={IntroCard}
          durationInFrames={135}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            eyebrow: "CONVERSACIÓN EN ESPAÑOL · SPANISH CONVERSATION",
            titleEs: "Las 3 Regiones de México",
            titleEn: "The 3 Regions of Mexico",
            subtitle:
              "Con Maestro Jorge Ambriz y Khajan Pandey · Subtítulos bilingües",
          }}
        />
        <Composition
          id="ConversationSource"
          component={ConversationSource}
          durationInFrames={6054}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="OutroCard"
          component={OutroCard}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleEs: "Un país diverso, una sola identidad",
            titleEn: "One diverse country, one shared identity",
            closingNoteEs:
              "¡Gracias por ver! Suscríbete para más español real.",
            closingNoteEn:
              "Thanks for watching! Subscribe for more real Spanish conversations.",
          }}
        />
        <Composition
          id="MexicoRegionPanel"
          component={MexicoRegionPanel}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            focus: "norte",
            badge: "REGIÓN 01 · NORTE",
            titleEs: "Zona Norte",
            titleEn: "Northern Mexico",
            point1Es: "En los límites con Estados Unidos",
            point1En: "Borders the United States",
            point2Es: "Monterrey · Tijuana · Chihuahua",
            point2En: "Major industrial cities",
            pinsCsv: "tijuana,chihuahua,monterrey",
            showUsBorder: true,
            accentColor: "#E07A3D",
          }}
        />
      </Folder>
    </Folder>
  );
};
