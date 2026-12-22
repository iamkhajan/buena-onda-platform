import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../fonts";

type Props = {
  readonly chapterNumber: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const ChapterBadgeInner: React.FC<Props> = ({
  chapterNumber,
  titleEs,
  titleEn,
  accentColor,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const slideX = interpolate(frame, [0, 16], [-32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 48,
        left: 56,
        display: "flex",
        alignItems: "center",
        gap: 16,
        backgroundColor: "rgba(13, 18, 26, 0.84)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderRadius: 16,
        padding: "12px 24px 12px 16px",
        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.42)",
        opacity: Math.min(enter, exit),
        translate: `${slideX}px 0px`,
        ...style,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          backgroundColor: accentColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: HEADING_FONT,
          fontSize: 21,
          fontWeight: 800,
          color: "#0D121A",
          flexShrink: 0,
        }}
      >
        {chapterNumber}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 24,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.15,
          }}
        >
          {titleEs}
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 17,
            fontWeight: 500,
            color: "#F6D794",
            marginTop: 2,
          }}
        >
          {titleEn}
        </div>
      </div>
    </div>
  );
};

export const ChapterBadge = Interactive.create({
  Component: ChapterBadgeInner,
  layout: "none",
  schema: {
    chapterNumber: {
      type: "string",
      default: "01",
      description: "Chapter number",
    },
    titleEs: {
      type: "string",
      default: "La Pregunta",
      description: "Spanish chapter title",
    },
    titleEn: {
      type: "string",
      default: "The Question",
      description: "English chapter title",
    },
    accentColor: {
      type: "color",
      default: "#1F9D8B",
      description: "Accent color",
    },
  },
});
