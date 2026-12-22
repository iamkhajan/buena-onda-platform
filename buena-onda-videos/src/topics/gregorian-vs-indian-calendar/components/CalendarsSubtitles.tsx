import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CALENDARS_CAPTIONS } from "../data/calendars-subtitles";
import { BODY_FONT, HEADING_FONT } from "../../../shared/fonts";

type Props = {
  readonly showEnglish: boolean;
  readonly showSpeakerTag: boolean;
  readonly style?: React.CSSProperties;
};

const CalendarsSubtitlesInner: React.FC<Props> = ({
  showEnglish,
  showSpeakerTag,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activeCaption = CALENDARS_CAPTIONS.find(
    (c) => currentMs >= c.startMs && currentMs <= c.endMs,
  );

  if (!activeCaption) {
    return null;
  }

  const elapsedMs = currentMs - activeCaption.startMs;
  const remainingMs = activeCaption.endMs - currentMs;

  const fadeIn = interpolate(elapsedMs, [0, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const fadeOut = interpolate(remainingMs, [0, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideY = interpolate(elapsedMs, [0, 160], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const isTeacher = activeCaption.speaker === "Maestro Jorge";
  const badgeColor = isTeacher ? "#1F9D8B" : "#E07A3D";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 42,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        paddingLeft: 120,
        paddingRight: 120,
        opacity: Math.min(fadeIn, fadeOut),
        translate: `0px ${slideY}px`,
        ...style,
      }}
    >
      <div
        style={{
          maxWidth: 1340,
          backgroundColor: "rgba(12, 16, 22, 0.86)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 18,
          padding: "15px 30px 17px 30px",
          boxShadow: "0 14px 40px rgba(0, 0, 0, 0.48)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 7,
          textAlign: "center",
        }}
      >
        {showSpeakerTag ? (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 1,
            }}
          >
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: badgeColor,
              }}
            />
            <span
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(255, 255, 255, 0.74)",
              }}
            >
              {activeCaption.speaker}
            </span>
          </div>
        ) : null}

        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.24,
            color: "#FFFFFF",
            textShadow: "0 2px 10px rgba(0,0,0,0.45)",
          }}
        >
          {activeCaption.es}
        </div>

        {showEnglish ? (
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 25,
              fontWeight: 500,
              lineHeight: 1.28,
              color: "#F6D794",
            }}
          >
            {activeCaption.en}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const CalendarsSubtitles = Interactive.create({
  Component: CalendarsSubtitlesInner,
  layout: "none",
  schema: {
    showEnglish: {
      type: "boolean",
      default: true,
      description: "Show English translation",
    },
    showSpeakerTag: {
      type: "boolean",
      default: true,
      description: "Show speaker name badge",
    },
  },
});
