import React from "react";
import { Composition, Folder } from "remotion";
import {
  GeographyCard,
  KeyPointCard,
  QuoteBanner,
  StatCallout,
} from "./shared/components/CalloutCards";
import { ChapterBadge } from "./shared/components/ChapterBadge";
import { SpeakerLowerThird } from "./shared/components/SpeakerLowerThird";
import { GregorianVsIndianCalendarCompositions } from "./topics/gregorian-vs-indian-calendar/compositions";
import { MexicoRegionsCompositions } from "./topics/mexico-regions/compositions";
import { HindiSpanish1Compositions } from "./topics/hindi-spanish-1/compositions";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Video Topics — add each new topic's <...Compositions /> here */}
      <GregorianVsIndianCalendarCompositions />
      <MexicoRegionsCompositions />
      <HindiSpanish1Compositions />
      {/* Shared Reusable UI Elements */}
      <Folder name="SharedElements">
        <Composition
          id="ChapterBadge"
          component={ChapterBadge}
          durationInFrames={120}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            chapterNumber: "03",
            titleEs: "Zona Norte",
            titleEn: "Northern Mexico",
            accentColor: "#E07A3D",
          }}
        />
        <Composition
          id="SpeakerLowerThird"
          component={SpeakerLowerThird}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            speakerName: "Jorge Ambriz",
            roleEs: "Maestro de Español",
            roleEn: "Spanish Teacher · Mexico City",
            accentColor: "#1F9D8B",
          }}
        />
        <Composition
          id="KeyPointCard"
          component={KeyPointCard}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            label: "VOCABULARIO · KEY IDEA",
            textEs: "Catedrales, universidades y monumentos coloniales",
            textEn: "Cathedrals, universities & colonial architecture",
            accentColor: "#1F9D8B",
          }}
        />
        <Composition
          id="GeographyCard"
          component={GeographyCard}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleEs: "Áreas Geográficas",
            titleEn: "Diverse Mexican Landscapes",
          }}
        />
        <Composition
          id="QuoteBanner"
          component={QuoteBanner}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            quoteEs:
              "Todos nos sentimos mexicanos y vamos a seguir siendo siempre mexicanos.",
            quoteEn:
              "We all feel Mexican, and we will always continue to be Mexican.",
            attribution: "Maestro Jorge Ambriz",
          }}
        />
        <Composition
          id="StatCallout"
          component={StatCallout}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            bigValue: "~22M",
            unitEs: "personas",
            captionEs: "Una de las zonas más pobladas de América Latina",
            captionEn: "One of the most populated urban areas in Latin America",
            accentColor: "#FF6B6B",
          }}
        />
      </Folder>
    </>
  );
};
