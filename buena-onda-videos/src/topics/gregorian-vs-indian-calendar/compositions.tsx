import React from "react";
import { Composition, Folder, Still } from "remotion";
import { CalendarsConversationSource } from "./CalendarsConversationSource";
import { CalendarsLongFormVideo } from "./CalendarsLongFormVideo";
import {
  CalendarsShort1NewYear,
  CalendarsShort2RomanMyths,
  CalendarsShort3LunisolarDiwali,
} from "./CalendarsShorts";
import {
  ThumbLongForm16x9,
  ThumbShort1NewYear,
  ThumbShort2RomanMyths,
  ThumbShort3Diwali,
} from "./CalendarsThumbnails";
import {
  CalendarsShortPreview,
  CalendarsStoryboard,
  CalendarsThumbnailStill,
} from "./GregorianVsIndianCalendar";

export const GregorianVsIndianCalendarCompositions: React.FC = () => {
  return (
    <Folder name="GregorianVsBharatCalendar">
      <Composition
        id="Calendars-LongForm-16x9"
        component={CalendarsLongFormVideo}
        durationInFrames={10062}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Calendars-ConversationSource"
        component={CalendarsConversationSource}
        durationInFrames={9786}
        fps={30}
        width={1920}
        height={1080}
      />

      <Folder name="Shorts">
        <Composition
          id="Calendars-Short1-AnoNuevoBharat"
          component={CalendarsShort1NewYear}
          durationInFrames={1263}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Calendars-Short2-MitologiaRomana"
          component={CalendarsShort2RomanMyths}
          durationInFrames={1686}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Calendars-Short3-LunisolarYDiwali"
          component={CalendarsShort3LunisolarDiwali}
          durationInFrames={1594}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="Thumbnails">
        <Still
          id="Calendars-Thumb-LongForm-16x9"
          component={ThumbLongForm16x9}
          width={1280}
          height={720}
        />
        <Still
          id="Calendars-Thumb-Short1-9x16"
          component={ThumbShort1NewYear}
          width={1080}
          height={1920}
        />
        <Still
          id="Calendars-Thumb-Short2-9x16"
          component={ThumbShort2RomanMyths}
          width={1080}
          height={1920}
        />
        <Still
          id="Calendars-Thumb-Short3-9x16"
          component={ThumbShort3Diwali}
          width={1080}
          height={1920}
        />
        <Still
          id="Calendars-Thumb-Bharat"
          component={CalendarsThumbnailStill}
          width={1280}
          height={720}
          defaultProps={{
            imagePath:
              "gregorian-vs-indian-calendar/thumbnails/thumbnail-option-a-split.jpg",
            leftHeadline: "GREGORIAN",
            rightHeadline: "BHARAT CALENDAR",
            leftPill: "SOLAR · STARTS JAN 1",
            rightPill: "LUNISOLAR · STARTS CHAITRA",
          }}
        />
        <Still
          id="Calendars-Thumb-SpeakerReady"
          component={CalendarsThumbnailStill}
          width={1280}
          height={720}
          defaultProps={{
            imagePath:
              "gregorian-vs-indian-calendar/thumbnails/thumbnail-option-b-speaker-ready.jpg",
            leftHeadline: "GREGORIAN",
            rightHeadline: "BHARAT",
          }}
        />
        <Still
          id="Calendars-Thumb-DocStyle"
          component={CalendarsThumbnailStill}
          width={1280}
          height={720}
          defaultProps={{
            imagePath:
              "gregorian-vs-indian-calendar/thumbnails/thumbnail-option-c-doc-style.jpg",
          }}
        />
      </Folder>

      <Folder name="PreProduction">
        <Composition
          id="Calendars-Storyboard-16x9"
          component={CalendarsStoryboard}
          durationInFrames={600}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Calendars-ShortPreview-9x16"
          component={CalendarsShortPreview}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </Folder>
  );
};
