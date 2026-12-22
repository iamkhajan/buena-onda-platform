import { Video } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Interactive, Sequence, staticFile, Track, useVideoConfig } from "remotion";
import {
  ShortBilingualSubtitles,
  ShortCdmxStatVisual,
  ShortGeographyVisual,
  ShortHeader,
  ShortMapVisual,
  ShortQuoteVisual,
} from "./components/ShortsLayout";
import { HEADING_FONT } from "../../shared/fonts";

type ShortClipSegmentProps = {
  readonly sourceStartSec: number;
  readonly clipDurationSec: number;
};

/**
 * Renders one trimmed clip of `public/mexico-regions.mp4` inside the 16:9 Shorts frame
 * together with its synced bilingual subtitles and bottom visual explainer cards.
 *
 * Passing `trimBefore` and `durationInFrames` directly to `<Video>` ensures
 * `@remotion/media`'s browser preview audio player calculates the exact media end
 * timestamp (`trimBefore + duration`) even when `sourceStartSec` exceeds the Short's
 * total duration.
 */
const ShortClipSegmentInner: React.FC<ShortClipSegmentProps> = ({
  sourceStartSec,
  clipDurationSec,
}) => {
  const { fps } = useVideoConfig();
  const trimBeforeFrames = Math.round(sourceStartSec * fps);
  const clipFrames = Math.round(clipDurationSec * fps);

  return (
    <>
      {/* Clean 16:9 video frame (984x554) centered in the 1080x1920 Shorts canvas */}
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 48,
          width: 984,
          height: 554,
          borderRadius: 24,
          overflow: "hidden",
          border: "2px solid rgba(255, 255, 255, 0.22)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.58)",
          backgroundColor: "#000000",
        }}
      >
        <Video
          name="16:9 Source Footage"
          src={staticFile("mexico-regions/mexico-regions.mp4")}
          trimBefore={trimBeforeFrames}
          durationInFrames={clipFrames}
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      {/* Subtitles + bottom visual cards share the exact same source clock */}
      <Sequence
        layout="none"
        trimBefore={trimBeforeFrames}
        durationInFrames={clipFrames}
      >
        <ShortBilingualSubtitles
          name="Shorts Bilingual Subtitles"
          showEnglish={true}
        />

        <Track name="Shorts Visual Explainers">
          {/* Khajan hook visuals */}
          <ShortMapVisual
            name="Hook - Khajan Question"
            from={Math.round(10.4 * fps)}
            durationInFrames={Math.round(3 * fps)}
            focus="all"
            label="PREGUNTA · QUESTION"
            titleEs="¿Por qué México cambia tanto?"
            titleEn="Why does Mexico feel so different?"
            bulletEs="Khajan (estudiante) le pregunta al Maestro Jorge"
            bulletEn="Khajan (learner) asks Spanish teacher Jorge"
            pinsCsv=""
            showUsBorder={false}
            accentColor="#1F9D8B"
          />
          <ShortMapVisual
            name="Hook - Khajan 2+ Years in Mexico"
            from={Math.round(13.5 * fps)}
            durationInFrames={Math.round(5.4 * fps)}
            focus="all"
            label="EXPERIENCIA EN MÉXICO"
            titleEs="Más de 2 años en México"
            titleEn="Khajan · Spanish Learner"
            bulletEs="Viviendo en México y descubriendo sus regiones"
            bulletEn="Living in Mexico and discovering its distinct regions"
            pinsCsv=""
            showUsBorder={false}
            accentColor="#E07A3D"
          />
          <ShortMapVisual
            name="Hook - Different Parts of Mexico"
            from={Math.round(32.5 * fps)}
            durationInFrames={Math.round(5 * fps)}
            focus="all"
            label="LA DUDA · THE QUESTION"
            titleEs="Diferentes partes del país"
            titleEn="Different parts of Mexico"
            bulletEs="«¿Puedes explicarme por qué?»"
            bulletEn="“Can you explain to me why?”"
            pinsCsv=""
            showUsBorder={false}
            accentColor="#F6D794"
          />

          {/* Short 1 Jorge visuals (46.0s - 84.4s) */}
          <ShortMapVisual
            name="S1 - 3 Regions Overview"
            from={Math.round(46 * fps)}
            durationInFrames={Math.round(9 * fps)}
            focus="all"
            label="MAPA DE MÉXICO"
            titleEs="3 Grandes Regiones"
            titleEn="3 Main Regions"
            bulletEs="Norte · Centro · Sur / Sureste"
            bulletEn="North · Center · South / Southeast"
            pinsCsv=""
            showUsBorder={false}
            accentColor="#F6D794"
          />
          <ShortMapVisual
            name="S1 - Zona Norte Border"
            from={Math.round(55 * fps)}
            durationInFrames={Math.round(16.4 * fps)}
            focus="norte"
            label="REGIÓN 01 · NORTE"
            titleEs="Zona Norte"
            titleEn="Northern Mexico"
            bulletEs="Límites con EE.UU. · Ciudades industriales"
            bulletEn="Borders the U.S. · Industrial hubs"
            pinsCsv=""
            showUsBorder={true}
            accentColor="#E07A3D"
          />
          <ShortMapVisual
            name="S1 - Zona Norte Cities"
            from={Math.round(71.4 * fps)}
            durationInFrames={Math.round(13 * fps)}
            focus="norte"
            label="CIUDADES CLAVE · KEY CITIES"
            titleEs="Monterrey · Tijuana · Chihuahua"
            titleEn="Northern Industrial Cities"
            bulletEs="Mucha relación con Estados Unidos"
            bulletEn="Close cultural & economic ties with the U.S."
            pinsCsv="tijuana,chihuahua,monterrey"
            showUsBorder={true}
            accentColor="#E07A3D"
          />

          {/* Short 2 Jorge visuals (84.4s - 135.2s) */}
          <ShortMapVisual
            name="S2 - Zona Centro"
            from={Math.round(84.4 * fps)}
            durationInFrames={Math.round(18.1 * fps)}
            focus="centro"
            label="REGIÓN 02 · CENTRO"
            titleEs="Zona Centro"
            titleEn="Central Mexico"
            bulletEs="Catedrales, universidades y monumentos coloniales"
            bulletEn="Spanish colonial architecture & history"
            pinsCsv=""
            showUsBorder={false}
            accentColor="#1F9D8B"
          />
          <ShortMapVisual
            name="S2 - CDMX Capital"
            from={Math.round(102.5 * fps)}
            durationInFrames={Math.round(7.2 * fps)}
            focus="cdmx"
            label="CAPITAL DE MÉXICO"
            titleEs="Ciudad de México"
            titleEn="Capital of the Republic"
            bulletEs="Ubicada en el corazón de la Zona Centro"
            bulletEn="Located in the heart of Central Mexico"
            pinsCsv="cdmx"
            showUsBorder={false}
            accentColor="#FF6B6B"
          />
          <ShortMapVisual
            name="S2 - Zona Sureste"
            from={Math.round(109.7 * fps)}
            durationInFrames={Math.round(25.6 * fps)}
            focus="sureste"
            label="REGIÓN 03 · SURESTE"
            titleEs="Oaxaca · Yucatán · Chiapas"
            titleEn="Southern & Southeastern Mexico"
            bulletEs="Pueblos originarios · Lenguas y costumbres propias"
            bulletEn="Indigenous communities, languages & traditions"
            pinsCsv="oaxaca,chiapas,yucatan"
            showUsBorder={false}
            accentColor="#E6A82E"
          />

          {/* Short 3 visuals (143.6s - 201.6s) */}
          <ShortGeographyVisual
            name="S3 - Landscapes Grid"
            from={Math.round(143.6 * fps)}
            durationInFrames={Math.round(19.6 * fps)}
          />
          <ShortQuoteVisual
            name="S3 - Unity Quote"
            from={Math.round(163.2 * fps)}
            durationInFrames={Math.round(10.8 * fps)}
            quoteEs="Todos nos sentimos mexicanos y vamos a seguir siendo siempre mexicanos."
            quoteEn="We all feel Mexican, and we will always continue to be Mexican."
            attribution="Maestro Jorge Ambriz"
          />
          <ShortMapVisual
            name="S3 - Where Maestro Lives"
            from={Math.round(175 * fps)}
            durationInFrames={Math.round(14.8 * fps)}
            focus="cdmx"
            label="¿DÓNDE VIVE EL MAESTRO?"
            titleEs="Ciudad de México"
            titleEn="Where Maestro Jorge lives"
            bulletEs="Una de las zonas más pobladas de América Latina"
            bulletEn="One of the most populated areas in Latin America"
            pinsCsv="cdmx"
            showUsBorder={false}
            accentColor="#FF6B6B"
          />
          <ShortCdmxStatVisual
            name="S3 - 22M People Stat"
            from={Math.round(189.8 * fps)}
            durationInFrames={Math.round(12 * fps)}
          />
        </Track>
      </Sequence>
    </>
  );
};

export const ShortClipSegment = Interactive.create({
  Component: ShortClipSegmentInner,
  layout: "absolute-fill",
  schema: {
    sourceStartSec: {
      type: "number",
      default: 0,
      description: "Source start (seconds)",
      hiddenFromList: false,
    },
    clipDurationSec: {
      type: "number",
      default: 5,
      description: "Clip duration (seconds)",
      hiddenFromList: false,
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                           Shared Shorts Backdrop                           */
/* -------------------------------------------------------------------------- */

const ShortsShell: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(circle at 50% 24%, #1A2E38 0%, #0E151E 54%, #080C12 100%)",
    }}
  >
    {/* Top 3-color brand stripe */}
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
      <div style={{ flex: 1, backgroundColor: "#E07A3D" }} />
      <div style={{ flex: 1, backgroundColor: "#1F9D8B" }} />
      <div style={{ flex: 1, backgroundColor: "#E6A82E" }} />
    </div>

    {children}

    {/* Subtle bottom cue kept clear of YouTube Shorts UI */}
    <div
      style={{
        position: "absolute",
        bottom: 162,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 20,
          fontWeight: 700,
          color: "rgba(255, 255, 255, 0.56)",
          letterSpacing: "0.05em",
        }}
      >
        ESPAÑOL CON CULTURA REAL · BILINGUAL SUBTITLES
      </div>
    </div>
  </AbsoluteFill>
);

/* -------------------------------------------------------------------------- */
/*         3 YouTube Shorts (Khajan -> Maestro Jorge, Non-Overlapping)        */
/* -------------------------------------------------------------------------- */

/**
 * Short 1: 47.97s (1439 frames)
 * - 0:00.00 - 0:05.10: Khajan ("Yo he vivido en México... más de dos años.")
 * - 0:05.10 - 0:09.55: Khajan ("Sé que hay diferentes partes del país. ¿Puedes explicarme por qué?")
 * - 0:09.55 - 0:47.95: Maestro Jorge ("México se divide en tres partes... Zona Norte...")
 */
export const Short1ZonaNorte: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <ShortsShell>
      <ShortHeader
        name="Short 1 Header"
        badge={"Buena Onda ESPAÑOL REAL · Mexico PARTE 1 / 3"}
        titleEs={"¿México tiene 3 mundos COMPLETAMENTE diferentes?"}
        titleEn={"Mexico's 3 Regions "}
        accentColor="#E07A3D"
      />
      <Track name="Short 1 Clips">
        <ShortClipSegment
          name="Khajan - 2+ Years in Mexico"
          from={0}
          durationInFrames={Math.round(5.1 * fps)}
          sourceStartSec={13.6}
          clipDurationSec={5.1}
        />
        <ShortClipSegment
          name="Khajan - Asks Why"
          from={Math.round(5.1 * fps)}
          durationInFrames={Math.round(4.45 * fps)}
          sourceStartSec={32.85}
          clipDurationSec={4.45}
        />
        <ShortClipSegment
          name="Jorge - 3 Regions & Zona Norte"
          from={Math.round(9.55 * fps)}
          durationInFrames={Math.round(38.4 * fps)}
          sourceStartSec={46}
          clipDurationSec={38.4}
        />
      </Track>
    </ShortsShell>
  );
};

/**
 * Short 2: 56.97s (1709 frames)
 * - 0:00.00 - 0:01.70: Khajan ("Tenía una duda...")
 * - 0:01.70 - 0:06.15: Khajan ("Sé que hay diferentes partes del país. ¿Puedes explicarme por qué?")
 * - 0:06.15 - 0:56.95: Maestro Jorge (Zona Centro + CDMX + Zona Sureste)
 */
export const Short2CentroVsSureste: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <ShortsShell>
      <ShortHeader
        name="Short 2 Header"
        badge={"Buena Onda ESPAÑOL REAL · Mexico PARTE 2 / 3"}
        titleEs="Centro vs. Sureste de México"
        titleEn="Colonial Heartland vs. Indigenous Roots"
        accentColor="#1F9D8B"
      />
      <Track name="Short 2 Clips">
        <ShortClipSegment
          name="Khajan - Tenía una duda"
          from={0}
          durationInFrames={Math.round(1.7 * fps)}
          sourceStartSec={10.9}
          clipDurationSec={1.7}
        />
        <ShortClipSegment
          name="Khajan - Asks Why"
          from={Math.round(1.7 * fps)}
          durationInFrames={Math.round(4.45 * fps)}
          sourceStartSec={32.85}
          clipDurationSec={4.45}
        />
        <ShortClipSegment
          name="Jorge - Centro & Sureste"
          from={Math.round(6.15 * fps)}
          durationInFrames={Math.round(50.8 * fps)}
          sourceStartSec={84.4}
          clipDurationSec={50.8}
        />
      </Track>
    </ShortsShell>
  );
};

/**
 * Short 3: 56.20s (1686 frames)
 * - 0:00.00 - 0:26.20: Khajan ("Y maestro, ¿en qué parte del país vives?") -> uncut Jorge CDMX (22M)
 * - 0:26.20 - 0:56.20: Maestro Jorge (Landscapes & National Unity quote)
 */
export const Short3GeografiaYCDMX: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <ShortsShell>
      <ShortHeader
        name="Short 3 Header"
        badge={"Buena Onda ESPAÑOL REAL · Mexico PARTE 3 / 3"}
        titleEs="22M en CDMX + Un país diverso"
        titleEn="Mexico City, Landscapes & Unity"
        accentColor="#E6A82E"
      />
      <Track name="Short 3 Clips">
        <ShortClipSegment
          name="Khajan Asks + Jorge CDMX (22M)"
          from={0}
          durationInFrames={Math.round(26.2 * fps)}
          sourceStartSec={175.4}
          clipDurationSec={26.2}
        />
        <ShortClipSegment
          name="Jorge - Landscapes & Unity"
          from={Math.round(26.2 * fps)}
          durationInFrames={Math.round(30 * fps)}
          sourceStartSec={143.6}
          clipDurationSec={30}
        />
      </Track>
    </ShortsShell>
  );
};
