import { Video } from "@remotion/media";
import React from "react";
import { Interactive, staticFile, Track, useVideoConfig } from "remotion";
import { CalendarsSubtitles } from "./components/CalendarsSubtitles";
import {
  CalendarConceptPanel,
  DaysOfWeekPanel,
  SamvatPopupOverlay,
  WeekdayPopupOverlay,
} from "./components/CalendarsVisuals";
import { StatCallout } from "../../shared/components/CalloutCards";
import { ChapterBadge } from "../../shared/components/ChapterBadge";
import { SpeakerLowerThird } from "../../shared/components/SpeakerLowerThird";

/**
 * Synced to `clean-conversation.mp4` (326.20s / 9786 frames @ 30fps, original 1.0x speed).
 * Visual-first, minimal-text layout keeping the conversation and animated visuals front and center.
 */
const CalendarsConversationSourceInner: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      <Video
        name="Clean Conversation Footage (1.0x)"
        src={staticFile(
          "gregorian-vs-indian-calendar/clean-conversation.mp4",
        )}
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
        }}
      />

      {/* Subtle top and bottom vignette for legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(8,12,18,0.4) 0%, rgba(8,12,18,0) 18%, rgba(8,12,18,0) 68%, rgba(8,12,18,0.68) 100%)",
        }}
      />

      {/* Track 1: Compact Chapter Badges (top-left) */}
      <Track name="Chapter Badges">
        <ChapterBadge
          name="Ch 01 - Dos Mundos"
          from={Math.round(0.4 * fps)}
          durationInFrames={Math.round(64.5 * fps)}
          chapterNumber="01"
          titleEs="Dos Calendarios"
          titleEn="Gregorian & Panchang"
          accentColor="#38C9B4"
        />
        <ChapterBadge
          name="Ch 02 - Gregoriano"
          from={Math.round(65.1 * fps)}
          durationInFrames={Math.round(42.2 * fps)}
          chapterNumber="02"
          titleEs="Gregoriano"
          titleEn="1582 · Solar"
          accentColor="#1F9D8B"
        />
        <ChapterBadge
          name="Ch 03 - Meses"
          from={Math.round(107.5 * fps)}
          durationInFrames={Math.round(38.5 * fps)}
          chapterNumber="03"
          titleEs="Los Meses"
          titleEn="Roman Origins"
          accentColor="#1F9D8B"
        />
        <ChapterBadge
          name="Ch 04 - Días"
          from={Math.round(146.2 * fps)}
          durationInFrames={Math.round(42.7 * fps)}
          chapterNumber="04"
          titleEs="Los 7 Días"
          titleEn="Planets & Origins"
          accentColor="#E6A82E"
        />
        <ChapterBadge
          name="Ch 05 - Panchang"
          from={Math.round(189.1 * fps)}
          durationInFrames={Math.round(40.2 * fps)}
          chapterNumber="05"
          titleEs="El Panchang"
          titleEn="Chaitra · Spring"
          accentColor="#E07A3D"
        />
        <ChapterBadge
          name="Ch 06 - Lunisolar"
          from={Math.round(229.5 * fps)}
          durationInFrames={Math.round(37.7 * fps)}
          chapterNumber="06"
          titleEs="Lunisolar"
          titleEn="Vikram · Shak · Adhik Maas"
          accentColor="#E07A3D"
        />
        <ChapterBadge
          name="Ch 07 - Diwali"
          from={Math.round(267.4 * fps)}
          durationInFrames={Math.round(58.4 * fps)}
          chapterNumber="07"
          titleEs="Constelaciones y Diwali"
          titleEn="Nakshatras & Festivals"
          accentColor="#E6A82E"
        />
      </Track>

      {/* Track 2: Speaker Lower Thirds */}
      <Track name="Speaker Lower Thirds">
        <SpeakerLowerThird
          name="Lower Third - Maestro Jorge"
          from={Math.round(1.0 * fps)}
          durationInFrames={Math.round(6.0 * fps)}
          speakerName="Jorge Ambriz"
          roleEs="Maestro de Español"
          roleEn="Spanish Teacher"
          accentColor="#1F9D8B"
        />
        <SpeakerLowerThird
          name="Lower Third - Khajan Pandey"
          from={Math.round(17.0 * fps)}
          durationInFrames={Math.round(6.0 * fps)}
          speakerName="Khajan Pandey"
          roleEs="Estudiante de Español"
          roleEn="Bharat · Spanish Learner"
          accentColor="#E07A3D"
        />
      </Track>

      {/* Track 3: Right-Side Minimal Animated Reference Visuals */}
      <Track name="Reference Visuals">
        <CalendarConceptPanel
          name="Visual - New Year Jan vs Chaitra"
          from={Math.round(10.0 * fps)}
          durationInFrames={Math.round(19.6 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg"
          badge="AÑO NUEVO"
          titleEs="Enero vs. Marzo–Abril"
          titleEn="Jan 1 · Chaitra (Spring)"
          accentColor="#E6A82E"
        />
        <CalendarConceptPanel
          name="Visual - Two Calendars in India"
          from={Math.round(29.8 * fps)}
          durationInFrames={Math.round(23.4 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/03-origins-rome-vs-india.jpg"
          badge="DOS CALENDARIOS"
          titleEs="Trabajo · Tradición"
          titleEn="Gregorian · Panchang"
          accentColor="#E07A3D"
        />
        <CalendarConceptPanel
          name="Visual - 1582 Pope Gregory XIII"
          from={Math.round(65.2 * fps)}
          durationInFrames={Math.round(19.6 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/03-origins-rome-vs-india.jpg"
          badge="1582 · ROMA"
          titleEs="Papa Gregorio XIII"
          titleEn="Gregorian Reform"
          accentColor="#1F9D8B"
        />
        <CalendarConceptPanel
          name="Visual - 100% Solar Orbit"
          from={Math.round(85.0 * fps)}
          durationInFrames={Math.round(22.3 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/01-gregorian-solar-orbit.jpg"
          badge="100% SOLAR"
          titleEs="Ciclo Solar · 365 Días"
          titleEn="+1 Leap Day Every 4 Years"
          accentColor="#1F9D8B"
        />
        <CalendarConceptPanel
          name="Visual - Roman God Janus"
          from={Math.round(114.2 * fps)}
          durationInFrames={Math.round(16.0 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/05-month-names-origins.jpg"
          badge="ENERO · ROMA"
          titleEs="Jano · Dios de 2 Caras"
          titleEn="Past & Future"
          accentColor="#1F9D8B"
        />
        <CalendarConceptPanel
          name="Visual - Abril & Latin Numbers"
          from={Math.round(130.4 * fps)}
          durationInFrames={Math.round(15.7 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/05-month-names-origins.jpg"
          badge="10 MESES ROMANOS"
          titleEs="Abril · Sept (7) a Dic (10)"
          titleEn="Spring & Latin Numerals"
          accentColor="#E6A82E"
        />
        <DaysOfWeekPanel
          name="Visual - 7 Days of the Week"
          from={Math.round(160.3 * fps)}
          durationInFrames={Math.round(24.5 * fps)}
          titleEs="Los 7 Días"
        />
        <CalendarConceptPanel
          name="Visual - Lunisolar Sync"
          from={Math.round(190.2 * fps)}
          durationInFrames={Math.round(14.0 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg"
          badge="LUNISOLAR"
          titleEs="Luna + Sol"
          titleEn="Panchang Sync"
          accentColor="#E07A3D"
        />
        <CalendarConceptPanel
          name="Visual - Chaitra Spring Festivals"
          from={Math.round(204.3 * fps)}
          durationInFrames={Math.round(20.5 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg"
          badge="CHAITRA · PRIMAVERA"
          titleEs="Gudi Padwa · Ugadi · Navratri"
          titleEn="Bharat's Spring New Year"
          accentColor="#E07A3D"
        />
        <CalendarConceptPanel
          name="Visual - Lunar Cycle 29.5d"
          from={Math.round(229.5 * fps)}
          durationInFrames={Math.round(22.4 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg"
          badge="CICLO LUNAR"
          titleEs="29.5 Días · 15 + 15"
          titleEn="Waxing + Waning Moon"
          accentColor="#E07A3D"
        />
        <CalendarConceptPanel
          name="Visual - Adhik Maas"
          from={Math.round(252.0 * fps)}
          durationInFrames={Math.round(15.3 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/02-indian-lunisolar-panchang.jpg"
          badge="MES EXTRA"
          titleEs="+1 Mes · Adhik Maas"
          titleEn="Every 2–3 Years"
          accentColor="#E6A82E"
        />
        <CalendarConceptPanel
          name="Visual - 12 Months & Constellations"
          from={Math.round(271.6 * fps)}
          durationInFrames={Math.round(16.1 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/05-month-names-origins.jpg"
          badge="NAKSHATRAS"
          titleEs="Chaitra → Phalgun"
          titleEn="12–13 Months · Full Moon Stars"
          accentColor="#E6A82E"
        />
        <CalendarConceptPanel
          name="Visual - Diwali Changing Date"
          from={Math.round(287.8 * fps)}
          durationInFrames={Math.round(16.7 * fps)}
          imagePath="gregorian-vs-indian-calendar/references/06-diwali-lunar-festivals.jpg"
          imageTag="🪔 DIWALI · OCT / NOV"
          badge="FESTIVAL LUNAR"
          titleEs="Diwali Cambia Cada Año"
          titleEn="Shifts on Gregorian Calendar"
          accentColor="#E6A82E"
        />
      </Track>

      {/* Track 4: Left-Side Minimal Animated Pop-Ups Only */}
      <Track name="Animated Pop-Ups">
        <StatCallout
          name="Pop - 365 Solar Days"
          from={Math.round(91.7 * fps)}
          durationInFrames={Math.round(14.5 * fps)}
          bigValue="365"
          unitEs="+ 1 bisiesto"
          captionEs="Cada 4 años (366 días)"
          captionEn="Leap year every 4 years"
          accentColor="#1F9D8B"
        />
        <WeekdayPopupOverlay
          name="Pop-Up - Days of the Week"
          from={Math.round(160.3 * fps)}
          durationInFrames={Math.round(23.5 * fps)}
        />
        <SamvatPopupOverlay
          name="Pop-Up - Vikram & Shak Samvat"
          from={Math.round(229.5 * fps)}
          durationInFrames={Math.round(13.5 * fps)}
          vikramDelaySec={2.6}
          shakDelaySec={4.5}
        />
        <StatCallout
          name="Pop - 354 Lunar Days"
          from={Math.round(252.0 * fps)}
          durationInFrames={Math.round(14.5 * fps)}
          bigValue="~354"
          unitEs="días"
          captionEs="+ Adhik Maas cada 2–3 años"
          captionEn="+1 extra leap month"
          accentColor="#E07A3D"
        />
      </Track>

      {/* Track 5: Bilingual Subtitles (ES + EN) */}
      <CalendarsSubtitles
        name="Bilingual Subtitles (ES + EN)"
        showEnglish={true}
        showSpeakerTag={true}
      />
    </>
  );
};

export const CalendarsConversationSource = Interactive.create({
  Component: CalendarsConversationSourceInner,
  layout: "absolute-fill",
});
