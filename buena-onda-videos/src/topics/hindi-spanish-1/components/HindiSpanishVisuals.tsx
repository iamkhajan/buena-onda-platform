import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, HEADING_FONT, HINDI_FONT } from "../../../shared/fonts";
import { REFERENCE_IMAGES, TOPIC_THEME } from "../data/scenes";

/* -------------------------------------------------------------------------- */
/*                     AudioFirstNoirReveal (MasterClass Hook)                */
/* -------------------------------------------------------------------------- */

type NoirRevealProps = {
  readonly imagePath: string;
  readonly eyebrow: string;
  readonly phrase: string;
  readonly subtitle: string;
  readonly accentColor: string;
  readonly titleColor: string;
  readonly subtitleColor: string;
  readonly isVertical: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Audio-first dark noir opening:
 * Frame 0 begins on deep charcoal darkness while voice & ambient synth play in the background.
 * Then the editorial illustration rises cinematically out of darkness with minimalist kinetic typography,
 * and smoothly dissolves away to reveal the speaker on camera.
 */
const AudioFirstNoirRevealInner: React.FC<NoirRevealProps> = ({
  imagePath,
  eyebrow,
  phrase,
  subtitle,
  accentColor,
  titleColor,
  subtitleColor,
  isVertical,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Whole overlay smoothly dissolves away at the end to reveal the speaker on camera
  const containerExit = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Audio leads first (frames 0–6 dark noir), then illustration rises out of darkness (frames 6–30)
  const artOpacity = interpolate(frame, [6, 30], [0, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const artScale = interpolate(frame, [4, durationInFrames], [1.14, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Minimalist high-contrast kinetic typography enters right as the illustration blooms
  const textOpacity = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const textY = interpolate(frame, [10, 28], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ruleWidth = interpolate(frame, [12, 32], [0, isVertical ? 140 : 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: TOPIC_THEME.backdrop,
        overflow: "hidden",
        opacity: containerExit,
        zIndex: 40,
        ...style,
      }}
    >
      {/* Editorial illustration rising cinematically out of darkness */}
      <Img
        src={staticFile(imagePath)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: artOpacity,
          scale: `${artScale}`,
        }}
      />

      {/* Dramatic MasterClass radial noir spotlight scrim */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 46%, rgba(7,10,15,0.28) 0%, rgba(7,10,15,0.72) 64%, rgba(7,10,15,0.94) 100%)",
        }}
      />

      {/* Top 3-color brand accent hairline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: isVertical ? 10 : 6,
          display: "flex",
        }}
      >
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.terracottaAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.tealAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.goldAccent }} />
      </div>

      {/* Centered minimalist high-contrast title reveal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: isVertical ? "0 76px" : "0 180px",
          textAlign: "center",
          opacity: textOpacity,
          translate: `0px ${textY}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            backgroundColor: "rgba(7, 10, 15, 0.76)",
            border: `1.5px solid ${accentColor}`,
            borderRadius: 999,
            padding: "8px 22px",
            fontFamily: HEADING_FONT,
            fontSize: isVertical ? 20 : 18,
            fontWeight: 800,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#7FE4D5",
            marginBottom: 22,
          }}
        >
          {eyebrow}
        </div>

        <div
          style={{
            width: ruleWidth,
            height: 3,
            backgroundColor: accentColor,
            borderRadius: 999,
            marginBottom: 26,
          }}
        />

        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: isVertical ? 76 : 82,
            fontWeight: 800,
            lineHeight: 1.12,
            color: titleColor,
            textShadow: "0 12px 42px rgba(0, 0, 0, 0.78)",
          }}
        >
          {phrase}
        </div>

        {subtitle ? (
          <div
            style={{
              marginTop: 20,
              fontFamily: BODY_FONT,
              fontSize: isVertical ? 30 : 28,
              fontWeight: 500,
              letterSpacing: "0.02em",
              color: subtitleColor,
              textShadow: "0 8px 24px rgba(0, 0, 0, 0.72)",
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const AudioFirstNoirReveal = Interactive.create({
  Component: AudioFirstNoirRevealInner,
  layout: "none",
  schema: {
    imagePath: {
      type: "string",
      default: REFERENCE_IMAGES.beyondControl,
      description: "Full-screen B-roll illustration path",
    },
    eyebrow: {
      type: "string",
      default: "BUENA ONDA · ESPAÑOL ↔ HINDI",
      description: "Minimal top eyebrow",
    },
    phrase: {
      type: "string",
      default: "“Lo que ha de pasar, pasará.”",
      description: "Opening phrase headline",
    },
    subtitle: {
      type: "string",
      default: "",
      description: "Optional subtitle line",
    },
    accentColor: {
      type: "color",
      default: TOPIC_THEME.tealAccent,
      description: "Accent color",
    },
    titleColor: {
      type: "color",
      default: TOPIC_THEME.titleColor,
      description: "Title text color",
    },
    subtitleColor: {
      type: "color",
      default: TOPIC_THEME.subtitleColor,
      description: "Subtitle text color",
    },
    isVertical: {
      type: "boolean",
      default: false,
      description: "Optimize typography scale for 9:16 vertical",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                  FullScreenBrollCutaway (MasterClass B-Roll)               */
/* -------------------------------------------------------------------------- */

type FullScreenBrollProps = {
  readonly imagePath: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accentColor: string;
  readonly titleColor: string;
  readonly subtitleColor: string;
  readonly useHindiFont: boolean;
  readonly isVertical: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Full-screen cinematic editorial illustration cutaway over continuing speaker voiceover.
 * Smooth cubic fade-in & fade-out, continuous slow Ken Burns push-in, and crisp MasterClass
 * minimalist lower-left (16:9) or centered (9:16) title bar.
 */
const FullScreenBrollCutawayInner: React.FC<FullScreenBrollProps> = ({
  imagePath,
  badge,
  title,
  subtitle,
  accentColor,
  titleColor,
  subtitleColor,
  useHindiFont,
  isVertical,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 14), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );
  const opacity = Math.min(fadeIn, fadeOut);

  const imgScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textSlideY = interpolate(frame, [4, 22], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: TOPIC_THEME.backdrop,
        overflow: "hidden",
        opacity,
        zIndex: 40,
        ...style,
      }}
    >
      <Img
        src={staticFile(imagePath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${imgScale}`,
        }}
      />

      {/* Sleek cinematic vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isVertical
            ? "linear-gradient(180deg, rgba(7,10,15,0.62) 0%, rgba(7,10,15,0.12) 32%, rgba(7,10,15,0.18) 62%, rgba(7,10,15,0.92) 100%)"
            : "linear-gradient(180deg, rgba(7,10,15,0.34) 0%, rgba(7,10,15,0.06) 44%, rgba(7,10,15,0.86) 100%)",
        }}
      />

      {/* Minimalist typographic lower bar */}
      <div
        style={{
          position: "absolute",
          ...(isVertical
            ? {
                bottom: 240,
                left: 64,
                right: 64,
                textAlign: "center",
              }
            : {
                bottom: 72,
                left: 88,
                right: 88,
                display: "flex",
                alignItems: "stretch",
                gap: 24,
              }),
          translate: `0px ${textSlideY}px`,
        }}
      >
        {!isVertical ? (
          <div
            style={{
              width: 7,
              borderRadius: 999,
              backgroundColor: accentColor,
              flexShrink: 0,
            }}
          />
        ) : null}

        <div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: isVertical ? 20 : 18,
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: accentColor,
              marginBottom: 8,
            }}
          >
            {badge}
          </div>
          <div
            style={{
              fontFamily: useHindiFont ? HINDI_FONT : HEADING_FONT,
              fontSize: isVertical
                ? useHindiFont
                  ? 50
                  : 58
                : useHindiFont
                  ? 54
                  : 60,
              fontWeight: 800,
              color: titleColor,
              lineHeight: 1.15,
              textShadow: "0 10px 30px rgba(0, 0, 0, 0.72)",
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                marginTop: 8,
                fontFamily: BODY_FONT,
                fontSize: isVertical ? 28 : 24,
                fontWeight: 500,
                color: subtitleColor,
                textShadow: "0 6px 20px rgba(0, 0, 0, 0.65)",
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export const FullScreenBrollCutaway = Interactive.create({
  Component: FullScreenBrollCutawayInner,
  layout: "none",
  schema: {
    imagePath: {
      type: "string",
      default: REFERENCE_IMAGES.beyondControl,
      description: "Full-screen B-roll illustration path",
    },
    badge: {
      type: "string",
      default: "01 · SIN CONTROL",
      description: "Top eyebrow label",
    },
    title: {
      type: "string",
      default: "Fuera de Nuestro Control",
      description: "Primary headline",
    },
    subtitle: {
      type: "string",
      default: "Things outside our hands",
      description: "Supporting subtitle",
    },
    accentColor: {
      type: "color",
      default: TOPIC_THEME.tealAccent,
      description: "Accent bar and badge color",
    },
    titleColor: {
      type: "color",
      default: TOPIC_THEME.titleColor,
      description: "Title text color",
    },
    subtitleColor: {
      type: "color",
      default: TOPIC_THEME.subtitleColor,
      description: "Subtitle text color",
    },
    useHindiFont: {
      type: "boolean",
      default: false,
      description: "Use Devanagari Hind font for title",
    },
    isVertical: {
      type: "boolean",
      default: false,
      description: "Optimize layout for 9:16 vertical",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                           FloatingPhraseOverlay                            */
/* -------------------------------------------------------------------------- */

type FloatingPhraseProps = {
  readonly eyebrow: string;
  readonly phrase: string;
  readonly secondaryLine: string;
  readonly accentColor: string;
  readonly titleColor: string;
  readonly subtitleColor: string;
  readonly useHindiFont: boolean;
  readonly align: string;
  readonly style?: React.CSSProperties;
};

const FloatingPhraseOverlayInner: React.FC<FloatingPhraseProps> = ({
  eyebrow,
  phrase,
  secondaryLine,
  accentColor,
  titleColor,
  subtitleColor,
  useHindiFont,
  align,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const enter = interpolate(frame, [0, 16], [0, 1], {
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
      easing: Easing.in(Easing.cubic),
    },
  );
  const scaleIn = interpolate(frame, [0, 18], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const floatY = Math.sin((frame / fps) * Math.PI * 1.3) * 4;
  const enterY = interpolate(frame, [0, 16], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const isBottom = align === "bottom-center";

  return (
    <div
      style={{
        position: "absolute",
        ...(isBottom
          ? {
              bottom: 64,
              left: 120,
              right: 120,
              display: "flex",
              justifyContent: "center",
            }
          : {
              top: 210,
              left: 56,
              width: 440,
            }),
        pointerEvents: "none",
        opacity: Math.min(enter, exit),
        translate: `0px ${enterY + floatY}px`,
        scale: `${scaleIn}`,
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: TOPIC_THEME.cardBg,
          border: `2px solid ${accentColor}`,
          borderRadius: 22,
          padding: isBottom ? "22px 42px" : "22px 26px",
          boxShadow: "0 22px 54px rgba(0, 0, 0, 0.56)",
          textAlign: isBottom ? "center" : "left",
          maxWidth: isBottom ? 1140 : 440,
        }}
      >
        {eyebrow ? (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: accentColor,
              }}
            />
            <span
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: accentColor,
              }}
            >
              {eyebrow}
            </span>
          </div>
        ) : null}

        <div
          style={{
            fontFamily: useHindiFont ? HINDI_FONT : HEADING_FONT,
            fontSize: isBottom ? 44 : 31,
            fontWeight: 800,
            lineHeight: 1.18,
            color: titleColor,
          }}
        >
          {phrase}
        </div>

        {secondaryLine ? (
          <div
            style={{
              marginTop: 8,
              fontFamily: BODY_FONT,
              fontSize: isBottom ? 24 : 19,
              fontWeight: 600,
              lineHeight: 1.28,
              color: subtitleColor,
            }}
          >
            {secondaryLine}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const FloatingPhraseOverlay = Interactive.create({
  Component: FloatingPhraseOverlayInner,
  layout: "none",
  schema: {
    eyebrow: {
      type: "string",
      default: "FRASE DEL DÍA",
      description: "Top badge label",
    },
    phrase: {
      type: "string",
      default: "“Lo que ha de pasar, pasará.”",
      description: "Primary floating phrase",
    },
    secondaryLine: {
      type: "string",
      default: "",
      description: "Optional secondary line",
    },
    accentColor: {
      type: "color",
      default: TOPIC_THEME.tealAccent,
      description: "Border and badge accent color",
    },
    titleColor: {
      type: "color",
      default: TOPIC_THEME.titleColor,
      description: "Title text color",
    },
    subtitleColor: {
      type: "color",
      default: TOPIC_THEME.subtitleColor,
      description: "Subtitle text color",
    },
    useHindiFont: {
      type: "boolean",
      default: false,
      description: "Use Devanagari Hind font for primary phrase",
    },
    align: {
      type: "string",
      default: "bottom-center",
      description: "Placement on 16:9 canvas (bottom-center or left)",
    },
  },
});

/* -------------------------------------------------------------------------- */
/*                           HindiSpanishOutroCard                            */
/* -------------------------------------------------------------------------- */

type OutroProps = {
  readonly spanishPhrase: string;
  readonly hindiDevanagari: string;
  readonly hindiTranslit: string;
  readonly ctaLine: string;
  readonly titleColor: string;
  readonly subtitleColor: string;
};

const HindiSpanishOutroCardInner: React.FC<OutroProps> = ({
  spanishPhrase,
  hindiDevanagari,
  hindiTranslit,
  ctaLine,
  titleColor,
  subtitleColor,
}) => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const leftCardX = interpolate(frame, [10, 28], [-38, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const leftCardOpacity = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightCardX = interpolate(frame, [18, 36], [38, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const rightCardOpacity = interpolate(frame, [18, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const footerOpacity = interpolate(frame, [28, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at 50% 24%, #1C2B38 0%, #0D121A 64%, #070A0F 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "76px 104px 68px 104px",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top 3-color brand bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          display: "flex",
        }}
      >
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.terracottaAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.tealAccent }} />
        <div style={{ flex: 1, backgroundColor: TOPIC_THEME.goldAccent }} />
      </div>

      {/* Header */}
      <div style={{ textAlign: "center", opacity: headerOpacity }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(31, 157, 139, 0.16)",
            border: "1px solid rgba(31, 157, 139, 0.48)",
            borderRadius: 999,
            padding: "8px 22px",
            marginBottom: 18,
          }}
        >
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#7FE4D5",
            }}
          >
            BUENA ONDA SPANISH · HINDI ↔ ESPAÑOL
          </span>
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 54,
            fontWeight: 800,
            color: titleColor,
            lineHeight: 1.12,
          }}
        >
          Dos Idiomas, Una Misma Sabiduría
        </div>
      </div>

      {/* Two side-by-side phrase cards */}
      <div
        style={{
          display: "flex",
          gap: 36,
          alignItems: "stretch",
          marginTop: 12,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "rgba(13, 18, 26, 0.86)",
            border: `2px solid ${TOPIC_THEME.tealAccent}`,
            borderRadius: 28,
            padding: "42px 44px",
            boxShadow: "0 20px 52px rgba(0, 0, 0, 0.45)",
            opacity: leftCardOpacity,
            translate: `${leftCardX}px 0px`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: "#38C9B4",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            ESPAÑOL · SPANISH
          </div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 44,
              fontWeight: 800,
              color: titleColor,
              lineHeight: 1.2,
            }}
          >
            {spanishPhrase}
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 500,
              color: subtitleColor,
            }}
          >
            Whatever will be, will be.
          </div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: "rgba(13, 18, 26, 0.86)",
            border: `2px solid ${TOPIC_THEME.terracottaAccent}`,
            borderRadius: 28,
            padding: "42px 44px",
            boxShadow: "0 20px 52px rgba(0, 0, 0, 0.45)",
            opacity: rightCardOpacity,
            translate: `${rightCardX}px 0px`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: "#F09B63",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            HINDI · MURPHY&apos;S LAW
          </div>
          <div
            style={{
              fontFamily: HINDI_FONT,
              fontSize: 40,
              fontWeight: 700,
              color: titleColor,
              lineHeight: 1.26,
            }}
          >
            {hindiDevanagari}
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 500,
              color: subtitleColor,
            }}
          >
            {hindiTranslit}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div
        style={{
          textAlign: "center",
          opacity: footerOpacity,
          fontFamily: BODY_FONT,
          fontSize: 24,
          fontWeight: 600,
          color: "rgba(255, 255, 255, 0.84)",
        }}
      >
        {ctaLine}
      </div>
    </div>
  );
};

export const HindiSpanishOutroCard = Interactive.create({
  Component: HindiSpanishOutroCardInner,
  layout: "absolute-fill",
  schema: {
    spanishPhrase: {
      type: "string",
      default: "“Lo que ha de pasar, pasará.”",
      description: "Spanish closing phrase",
    },
    hindiDevanagari: {
      type: "string",
      default: "“जो गलत हो सकता है, वो गलत हो के ही रहेगा।”",
      description: "Hindi Devanagari closing phrase",
    },
    hindiTranslit: {
      type: "string",
      default: "Jo galat ho sakta hai, woh galat ho ke hi rahega.",
      description: "Hindi transliteration",
    },
    ctaLine: {
      type: "string",
      default: "Maestro Jorge Ambriz & Khajan Pandey · Buena Onda Spanish",
      description: "Footer attribution & CTA",
    },
    titleColor: {
      type: "color",
      default: TOPIC_THEME.titleColor,
      description: "Primary headline text color",
    },
    subtitleColor: {
      type: "color",
      default: TOPIC_THEME.subtitleColor,
      description: "Secondary text color",
    },
  },
});
