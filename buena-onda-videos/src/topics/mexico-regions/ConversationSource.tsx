import { Video } from "@remotion/media";
import React from "react";
import { Interactive, staticFile, Track, useVideoConfig } from "remotion";
import { BilingualSubtitles } from "./components/BilingualSubtitles";
import {
  GeographyCard,
  KeyPointCard,
  QuoteBanner,
  StatCallout,
} from "../../shared/components/CalloutCards";
import { ChapterBadge } from "../../shared/components/ChapterBadge";
import { MexicoRegionPanel } from "./components/MexicoRegionPanel";
import { SpeakerLowerThird } from "../../shared/components/SpeakerLowerThird";

const ConversationSourceInner: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      {/* Main source footage scaled cleanly to 1920x1080 */}
      <Video
        name="Main Conversation Footage"
        src={staticFile("mexico-regions/mexico-regions.mp4")}
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
        }}
      />

      {/* Subtle top and bottom cinematic vignette for subtitle & badge legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(8,12,18,0.42) 0%, rgba(8,12,18,0) 18%, rgba(8,12,18,0) 68%, rgba(8,12,18,0.68) 100%)",
        }}
      />

      {/* Track 1: Chapter Badges (top-left) */}
      <Track name="Chapter Badges">
        <ChapterBadge
          name="Ch 01 - La Pregunta"
          from={Math.round(3 * fps)}
          durationInFrames={Math.round(42.5 * fps)}
          chapterNumber="01"
          titleEs="La Pregunta"
          titleEn="The Question"
          accentColor="#38C9B4"
        />
        <ChapterBadge
          name="Ch 02 - Las 3 Regiones"
          from={Math.round(46 * fps)}
          durationInFrames={Math.round(8.8 * fps)}
          chapterNumber="02"
          titleEs="Las 3 Regiones"
          titleEn="The 3 Regions of Mexico"
          accentColor="#F6D794"
        />
        <ChapterBadge
          name="Ch 03 - Zona Norte"
          from={Math.round(55 * fps)}
          durationInFrames={Math.round(29.2 * fps)}
          chapterNumber="03"
          titleEs="Zona Norte"
          titleEn="Northern Mexico"
          accentColor="#E07A3D"
        />
        <ChapterBadge
          name="Ch 04 - Zona Centro"
          from={Math.round(84.5 * fps)}
          durationInFrames={Math.round(25 * fps)}
          chapterNumber="04"
          titleEs="Zona Centro"
          titleEn="Central Mexico"
          accentColor="#1F9D8B"
        />
        <ChapterBadge
          name="Ch 05 - Zona Sureste"
          from={Math.round(109.8 * fps)}
          durationInFrames={Math.round(33.6 * fps)}
          chapterNumber="05"
          titleEs="Zona Sureste"
          titleEn="Southeastern Mexico"
          accentColor="#E6A82E"
        />
        <ChapterBadge
          name="Ch 06 - Geografía y Unidad"
          from={Math.round(143.8 * fps)}
          durationInFrames={Math.round(29.8 * fps)}
          chapterNumber="06"
          titleEs="Geografía y Unidad"
          titleEn="Geography & National Unity"
          accentColor="#E6A82E"
        />
        <ChapterBadge
          name="Ch 07 - Ciudad de México"
          from={Math.round(174.4 * fps)}
          durationInFrames={Math.round(27 * fps)}
          chapterNumber="07"
          titleEs="Ciudad de México"
          titleEn="Mexico City (CDMX)"
          accentColor="#FF6B6B"
        />
      </Track>

      {/* Track 2: Speaker Lower Thirds */}
      <Track name="Speaker Lower Thirds">
        <SpeakerLowerThird
          name="Lower Third - Khajan Pandey"
          from={Math.round(9 * fps)}
          durationInFrames={Math.round(6.5 * fps)}
          speakerName="Khajan Pandey"
          roleEs="Estudiante de Español"
          roleEn="Spanish Learner · 2+ years in Mexico"
          accentColor="#E07A3D"
        />
        <SpeakerLowerThird
          name="Lower Third - Maestro Jorge"
          from={Math.round(39 * fps)}
          durationInFrames={Math.round(6.5 * fps)}
          speakerName="Jorge Ambriz"
          roleEs="Maestro de Español"
          roleEn="Spanish Teacher · Mexico City"
          accentColor="#1F9D8B"
        />
      </Track>

      {/* Track 3: Right-side Animated Mexico Map, Geography & Quote Cards */}
      <Track name="Mexico Map & Visual Explainers">
        <MexicoRegionPanel
          name="Map - Guadalajara"
          from={Math.round(18.8 * fps)}
          durationInFrames={Math.round(10.5 * fps)}
          focus="guadalajara"
          badge="EXPERIENCIA EN MÉXICO"
          titleEs="Guadalajara, Jalisco"
          titleEn="Where Khajan first lived"
          point1Es="Más de 2 años viviendo en México"
          point1En="Over 2 years living in Mexico"
          point2Es="¿Por qué cada región es tan distinta?"
          point2En="Why is each region so different?"
          pinsCsv="guadalajara"
          showUsBorder={false}
          accentColor="#38C9B4"
        />
        <MexicoRegionPanel
          name="Map - 3 Regions Overview"
          from={Math.round(46.5 * fps)}
          durationInFrames={Math.round(8.3 * fps)}
          focus="all"
          badge="MAPA DE MÉXICO"
          titleEs="3 Grandes Regiones"
          titleEn="3 Main Regions"
          point1Es="Norte · Centro · Sur / Sureste"
          point1En="North · Center · South / Southeast"
          point2Es="Tres identidades culturales e históricas"
          point2En="Three cultural & historical identities"
          pinsCsv=""
          showUsBorder={false}
          accentColor="#F6D794"
        />
        <MexicoRegionPanel
          name="Map - Zona Norte Border"
          from={Math.round(55.2 * fps)}
          durationInFrames={Math.round(16 * fps)}
          focus="norte"
          badge="REGIÓN 01 · NORTE"
          titleEs="Zona Norte"
          titleEn="Northern Mexico"
          point1Es="En los límites con Estados Unidos"
          point1En="Borders the United States"
          point2Es="Ciudades de carácter industrial"
          point2En="Strong industrial cities & commerce"
          pinsCsv=""
          showUsBorder={true}
          accentColor="#E07A3D"
        />
        <MexicoRegionPanel
          name="Map - Zona Norte Cities"
          from={Math.round(71.4 * fps)}
          durationInFrames={Math.round(12.8 * fps)}
          focus="norte"
          badge="CIUDADES CLAVE · KEY CITIES"
          titleEs="Monterrey · Tijuana · Chihuahua"
          titleEn="Major Northern Industrial Hubs"
          point1Es="Mucha relación con Estados Unidos"
          point1En="Close cultural & economic ties with the U.S."
          point2Es="Motores industriales del norte"
          point2En="Industrial engines of northern Mexico"
          pinsCsv="tijuana,chihuahua,monterrey"
          showUsBorder={true}
          accentColor="#E07A3D"
        />
        <MexicoRegionPanel
          name="Map - Zona Centro"
          from={Math.round(84.6 * fps)}
          durationInFrames={Math.round(17.8 * fps)}
          focus="centro"
          badge="REGIÓN 02 · CENTRO"
          titleEs="Zona Centro"
          titleEn="Central Mexico"
          point1Es="Asentamiento colonial español"
          point1En="Historic Spanish colonial heartland"
          point2Es="Catedrales, universidades y monumentos"
          point2En="Cathedrals, universities & monuments"
          pinsCsv=""
          showUsBorder={false}
          accentColor="#1F9D8B"
        />
        <MexicoRegionPanel
          name="Map - Zona Centro CDMX"
          from={Math.round(102.6 * fps)}
          durationInFrames={Math.round(6.9 * fps)}
          focus="cdmx"
          badge="CAPITAL DE MÉXICO"
          titleEs="Ciudad de México"
          titleEn="Capital of the Mexican Republic"
          point1Es="Corazón político y cultural del país"
          point1En="Political & cultural heart of Mexico"
          point2Es="Ubicada en la Zona Centro"
          point2En="Located in Central Mexico"
          pinsCsv="cdmx"
          showUsBorder={false}
          accentColor="#FF6B6B"
        />
        <MexicoRegionPanel
          name="Map - Zona Sureste"
          from={Math.round(110 * fps)}
          durationInFrames={Math.round(25 * fps)}
          focus="sureste"
          badge="REGIÓN 03 · SURESTE"
          titleEs="Zona Sureste"
          titleEn="Southern & Southeastern Mexico"
          point1Es="Oaxaca · Yucatán · Chiapas"
          point1En="Key southern & southeastern states"
          point2Es="Pueblos originarios, lenguas y costumbres"
          point2En="Indigenous peoples, languages & traditions"
          pinsCsv="oaxaca,chiapas,yucatan"
          showUsBorder={false}
          accentColor="#E6A82E"
        />
        <MexicoRegionPanel
          name="Map - 3 Regions Summary"
          from={Math.round(135.2 * fps)}
          durationInFrames={Math.round(8.2 * fps)}
          focus="all"
          badge="RESUMEN · SUMMARY"
          titleEs="Norte · Centro · Sur"
          titleEn="Three Clearly Distinct Regions"
          point1Es="Tres partes perfectamente diferenciadas"
          point1En="Three distinct cultural & regional zones"
          point2Es="Historia, economía e identidad propia"
          point2En="Each with its own history and identity"
          pinsCsv="monterrey,cdmx,oaxaca"
          showUsBorder={false}
          accentColor="#F6D794"
        />
        <GeographyCard
          name="Geography Landscapes Card"
          from={Math.round(149 * fps)}
          durationInFrames={Math.round(14 * fps)}
          titleEs="Áreas Geográficas"
          titleEn="Diverse Mexican Landscapes"
        />
        <QuoteBanner
          name="Unity Quote Banner"
          from={Math.round(163.5 * fps)}
          durationInFrames={Math.round(10.2 * fps)}
          quoteEs="Todos nos sentimos mexicanos y vamos a seguir siendo siempre mexicanos."
          quoteEn="We all feel Mexican, and we will always continue to be Mexican."
          attribution="Maestro Jorge Ambriz"
        />
        <MexicoRegionPanel
          name="Map - CDMX Outro"
          from={Math.round(179.5 * fps)}
          durationInFrames={Math.round(21.8 * fps)}
          focus="cdmx"
          badge="¿DÓNDE VIVE EL MAESTRO?"
          titleEs="Ciudad de México (CDMX)"
          titleEn="Where Maestro Jorge lives"
          point1Es="Capital de la República Mexicana"
          point1En="Capital of Mexico"
          point2Es="Zona urbana de ~22 millones de personas"
          point2En="Metro area of ~22 million people"
          pinsCsv="cdmx"
          showUsBorder={false}
          accentColor="#FF6B6B"
        />
      </Track>

      {/* Track 4: Left-side Key Point & Stat Callouts */}
      <Track name="Key Callouts">
        <KeyPointCard
          name="Callout - Colonial Heritage"
          from={Math.round(94.5 * fps)}
          durationInFrames={Math.round(14 * fps)}
          label="VOCABULARIO · KEY IDEA"
          textEs="Catedrales, universidades y monumentos coloniales"
          textEn="Cathedrals, universities & colonial architecture"
          accentColor="#1F9D8B"
        />
        <KeyPointCard
          name="Callout - Pueblos Originarios"
          from={Math.round(121 * fps)}
          durationInFrames={Math.round(14 * fps)}
          label="CULTURA · HERITAGE"
          textEs="Pueblos originarios con su propia lengua y costumbres"
          textEn="Indigenous communities preserving their own languages & traditions"
          accentColor="#E6A82E"
        />
        <StatCallout
          name="Stat - 22M People in CDMX"
          from={Math.round(189.8 * fps)}
          durationInFrames={Math.round(11.5 * fps)}
          bigValue="~22M"
          unitEs="personas"
          captionEs="Una de las zonas más pobladas de América Latina"
          captionEn="One of the most populated urban areas in Latin America"
          accentColor="#FF6B6B"
        />
      </Track>

      {/* Track 5: Bilingual Subtitles (synced to source video timestamps) */}
      <BilingualSubtitles
        name="Bilingual Subtitles (ES + EN)"
        showEnglish={true}
        showSpeakerTag={true}
      />
    </>
  );
};

export const ConversationSource = Interactive.create({
  Component: ConversationSourceInner,
  layout: "absolute-fill",
});
