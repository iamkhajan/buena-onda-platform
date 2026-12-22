import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../fonts";

type Props = {
  readonly speakerName: string;
  readonly roleEs: string;
  readonly roleEn: string;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
};

const SpeakerLowerThirdInner: React.FC<Props> = ({
  speakerName,
  roleEs,
  roleEn,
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
    [Math.max(0, durationInFrames - 14), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const slideX = interpolate(frame, [0, 16], [-36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        bottom: 200,
        display: "flex",
        alignItems: "stretch",
        backgroundColor: "rgba(13, 18, 26, 0.88)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
        opacity: Math.min(enter, exit),
        translate: `${slideX}px 0px`,
        ...style,
      }}
    >
      <div
        style={{
          width: 7,
          backgroundColor: accentColor,
          flexShrink: 0,
        }}
      />
      <div style={{ padding: "14px 24px 16px 20px" }}>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 30,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.15,
          }}
        >
          {speakerName}
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 19,
            fontWeight: 600,
            color: accentColor,
            marginTop: 4,
          }}
        >
          {roleEs}
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 16,
            fontWeight: 400,
            color: "rgba(255, 255, 255, 0.72)",
            marginTop: 2,
          }}
        >
          {roleEn}
        </div>
      </div>
    </div>
  );
};

export const SpeakerLowerThird = Interactive.create({
  Component: SpeakerLowerThirdInner,
  layout: "none",
  schema: {
    speakerName: {
      type: "string",
      default: "Jorge Ambriz",
      description: "Speaker name",
    },
    roleEs: {
      type: "string",
      default: "Maestro de Español",
      description: "Spanish role",
    },
    roleEn: {
      type: "string",
      default: "Spanish Teacher",
      description: "English role",
    },
    accentColor: {
      type: "color",
      default: "#1F9D8B",
      description: "Accent color",
    },
  },
});
