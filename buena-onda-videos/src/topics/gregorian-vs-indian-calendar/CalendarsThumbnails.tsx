import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../../shared/fonts";

/* -------------------------------------------------------------------------- */
/*                  1. Long-Form YouTube Thumbnail (1280x720)                 */
/* -------------------------------------------------------------------------- */

export const ThumbLongForm16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090D14", overflow: "hidden" }}>
      {/* Vibrant split calendar art background */}
      <Img
        src={staticFile(
          "gregorian-vs-indian-calendar/thumbnails/thumbnail-option-a-split.jpg",
        )}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "brightness(0.72) contrast(1.08)",
        }}
      />

      {/* Strong readability gradient */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(8,12,18,0.9) 0%, rgba(8,12,18,0.22) 38%, rgba(8,12,18,0.25) 62%, rgba(8,12,18,0.92) 100%)",
        }}
      />

      {/* Top 3-color brand accent bar */}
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
        <div style={{ flex: 1, backgroundColor: "#1F9D8B" }} />
        <div style={{ flex: 1, backgroundColor: "#E6A82E" }} />
        <div style={{ flex: 1, backgroundColor: "#E07A3D" }} />
      </div>

      {/* Giant Top Headline */}
      <div
        style={{
          position: "absolute",
          top: 26,
          left: 40,
          right: 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(13, 18, 26, 0.88)",
            border: "2px solid rgba(246, 215, 148, 0.65)",
            borderRadius: 999,
            padding: "6px 20px",
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.09em",
              color: "#F6D794",
            }}
          >
            BUENA ONDA · REAL SPANISH (ES + EN)
          </span>
        </div>

        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 102,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
            textShadow: "0 10px 30px rgba(0,0,0,0.95)",
          }}
        >
          <span style={{ color: "#E6A82E" }}>2</span> CALENDARS?!
        </div>
      </div>

      {/* Left Portrait: Maestro Jorge (Gregorian) */}
      <div
        style={{
          position: "absolute",
          bottom: 34,
          left: 44,
          width: 390,
          height: 410,
          borderRadius: 28,
          overflow: "hidden",
          border: "5px solid #1F9D8B",
          boxShadow: "0 20px 54px rgba(0, 0, 0, 0.75)",
        }}
      >
        <Img
          src={staticFile(
            "gregorian-vs-indian-calendar/thumbnails/jorge_portrait.jpg",
          )}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 20%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(13,18,26,0) 62%, rgba(13,18,26,0.92) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: 16,
            right: 16,
            textAlign: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "#1F9D8B",
              borderRadius: 12,
              padding: "8px 14px",
              fontFamily: HEADING_FONT,
              fontSize: 28,
              fontWeight: 800,
              color: "#090D14",
              letterSpacing: "0.02em",
            }}
          >
            JAN 1 · SOLAR
          </div>
        </div>
      </div>

      {/* Right Portrait: Khajan (Bharat Panchang) */}
      <div
        style={{
          position: "absolute",
          bottom: 34,
          right: 44,
          width: 390,
          height: 410,
          borderRadius: 28,
          overflow: "hidden",
          border: "5px solid #E07A3D",
          boxShadow: "0 20px 54px rgba(0, 0, 0, 0.75)",
        }}
      >
        <Img
          src={staticFile(
            "gregorian-vs-indian-calendar/thumbnails/khajan_portrait.jpg",
          )}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 25%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(13,18,26,0) 62%, rgba(13,18,26,0.92) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: 16,
            right: 16,
            textAlign: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "#E07A3D",
              borderRadius: 12,
              padding: "8px 14px",
              fontFamily: HEADING_FONT,
              fontSize: 28,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "0.02em",
            }}
          >
            MARCH · BHARAT
          </div>
        </div>
      </div>

      {/* Center VS Emblem */}
      <div
        style={{
          position: "absolute",
          top: 360,
          left: "50%",
          translate: "-50% -50%",
          width: 148,
          height: 148,
          borderRadius: 999,
          backgroundColor: "#0D121A",
          border: "6px solid #E6A82E",
          boxShadow: "0 16px 46px rgba(0,0,0,0.85)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 64,
            fontWeight: 800,
            color: "#F6D794",
          }}
        >
          VS
        </span>
      </div>

      {/* Bottom Center Tag */}
      <div
        style={{
          position: "absolute",
          bottom: 42,
          left: "50%",
          translate: "-50% 0px",
          backgroundColor: "rgba(13, 18, 26, 0.94)",
          border: "2px solid rgba(255,255,255,0.22)",
          borderRadius: 16,
          padding: "12px 24px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 25,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          GREGORIAN vs. PANCHANG
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 18,
            fontWeight: 700,
            color: "#F6D794",
            marginTop: 2,
          }}
        >
          🇲🇽 Mexico &amp; 🇮🇳 India
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*                  Shared Vertical Shorts Thumbnail Shell                    */
/* -------------------------------------------------------------------------- */

const VerticalShortThumbnail: React.FC<{
  readonly topImage: string;
  readonly speakerImage: string;
  readonly accent: string;
  readonly badge: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly headlineAccentLine2?: boolean;
  readonly pillLeft?: string;
  readonly pillRight: string;
}> = ({
  topImage,
  speakerImage,
  accent,
  badge,
  headlineLine1,
  headlineLine2,
  headlineAccentLine2 = true,
  pillLeft,
  pillRight,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D121A", overflow: "hidden" }}>
      {/* Top Half: Artwork (1080x960) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 980,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(topImage)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.84) contrast(1.06)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(9,13,20,0.88) 0%, rgba(9,13,20,0.28) 46%, rgba(9,13,20,0.92) 100%)",
          }}
        />
      </div>

      {/* Bottom Half: Full-Bleed Speaker Portrait (1080x960) */}
      <div
        style={{
          position: "absolute",
          top: 960,
          left: 0,
          width: 1080,
          height: 960,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(speakerImage)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 22%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(9,13,20,0.75) 0%, rgba(9,13,20,0) 24%, rgba(9,13,20,0) 76%, rgba(9,13,20,0.72) 100%)",
          }}
        />
      </div>

      {/* Top 3-color stripe */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 12,
          display: "flex",
        }}
      >
        <div style={{ flex: 1, backgroundColor: "#E07A3D" }} />
        <div style={{ flex: 1, backgroundColor: "#1F9D8B" }} />
        <div style={{ flex: 1, backgroundColor: "#E6A82E" }} />
      </div>

      {/* Top Bold Headline Block */}
      <div
        style={{
          position: "absolute",
          top: 126,
          left: 44,
          right: 44,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(13, 18, 26, 0.9)",
            border: `2px solid ${accent}`,
            borderRadius: 999,
            padding: "10px 26px",
            fontFamily: HEADING_FONT,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.09em",
            color: "#F6D794",
            marginBottom: 24,
          }}
        >
          {badge}
        </div>

        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
            textShadow: "0 12px 36px rgba(0,0,0,0.95)",
          }}
        >
          {headlineLine1}
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            color: headlineAccentLine2 ? accent : "#FFFFFF",
            textShadow: "0 12px 36px rgba(0,0,0,0.95)",
            marginTop: 8,
          }}
        >
          {headlineLine2}
        </div>
      </div>

      {/* Center Seam High-Contrast Callout Bar */}
      <div
        style={{
          position: "absolute",
          top: 902,
          left: 44,
          right: 44,
          display: "flex",
          justifyContent: "center",
          gap: 18,
          zIndex: 10,
        }}
      >
        {pillLeft ? (
          <div
            style={{
              backgroundColor: "rgba(13, 18, 26, 0.95)",
              border: "3px solid rgba(255,255,255,0.28)",
              borderRadius: 20,
              padding: "18px 30px",
              fontFamily: HEADING_FONT,
              fontSize: 36,
              fontWeight: 800,
              color: "rgba(255,255,255,0.62)",
              textDecoration: "line-through",
              boxShadow: "0 16px 40px rgba(0,0,0,0.7)",
            }}
          >
            {pillLeft}
          </div>
        ) : null}

        <div
          style={{
            backgroundColor: accent,
            border: "4px solid #0D121A",
            borderRadius: 20,
            padding: "18px 36px",
            fontFamily: HEADING_FONT,
            fontSize: 38,
            fontWeight: 800,
            color: "#0D121A",
            boxShadow: "0 16px 44px rgba(0,0,0,0.75)",
          }}
        >
          {pillRight}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*                      2. Short 1 Thumbnail (1080x1920)                      */
/* -------------------------------------------------------------------------- */

export const ThumbShort1NewYear: React.FC = () => (
  <VerticalShortThumbnail
    topImage="gregorian-vs-indian-calendar/references/04-new-year-and-festivals.jpg"
    speakerImage="gregorian-vs-indian-calendar/thumbnails/khajan_portrait.jpg"
    accent="#E6A82E"
    badge="BUENA ONDA · SPANISH + EN"
    headlineLine1="NEW YEAR"
    headlineLine2="IN MARCH?!"
    pillLeft="JAN 1"
    pillRight="CHAITRA · INDIA"
  />
);

/* -------------------------------------------------------------------------- */
/*                      3. Short 2 Thumbnail (1080x1920)                      */
/* -------------------------------------------------------------------------- */

export const ThumbShort2RomanMyths: React.FC = () => (
  <VerticalShortThumbnail
    topImage="gregorian-vs-indian-calendar/references/05-month-names-origins.jpg"
    speakerImage="gregorian-vs-indian-calendar/thumbnails/jorge_portrait.jpg"
    accent="#38C9B4"
    badge="ROMAN MYTHS · SPANISH + EN"
    headlineLine1="JANUARY HAS"
    headlineLine2="2 FACES?!"
    pillRight="🌙 LUNES = MOON"
  />
);

/* -------------------------------------------------------------------------- */
/*                      4. Short 3 Thumbnail (1080x1920)                      */
/* -------------------------------------------------------------------------- */

export const ThumbShort3Diwali: React.FC = () => (
  <VerticalShortThumbnail
    topImage="gregorian-vs-indian-calendar/references/06-diwali-lunar-festivals.jpg"
    speakerImage="gregorian-vs-indian-calendar/thumbnails/khajan_portrait.jpg"
    accent="#E6A82E"
    badge="PANCHANG · SPANISH + EN"
    headlineLine1="WHY DIWALI"
    headlineLine2="MOVES!"
    pillRight="🪔 +1 EXTRA MONTH"
  />
);
