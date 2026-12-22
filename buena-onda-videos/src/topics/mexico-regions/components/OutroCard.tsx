import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../../../shared/fonts";
import { MexicoMapSvg } from "./MexicoMapSvg";

type Props = {
  readonly titleEs: string;
  readonly titleEn: string;
  readonly closingNoteEs: string;
  readonly closingNoteEn: string;
};

const OutroCardInner: React.FC<Props> = ({
  titleEs,
  titleEn,
  closingNoteEs,
  closingNoteEn,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const cardsY = interpolate(frame, [12, 30], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const cardsOpacity = interpolate(frame, [12, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at 22% 30%, #1D2D38 0%, #0F1720 55%, #090D14 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "76px 104px 72px 104px",
        boxSizing: "border-box",
        opacity,
      }}
    >
      {/* Top header + mini map */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#7FE4D5",
            }}
          >
            RESUMEN · RECAP
          </div>
          <h2
            style={{
              margin: "10px 0 0 0",
              fontFamily: HEADING_FONT,
              fontSize: 72,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.08,
            }}
          >
            {titleEs}
          </h2>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 34,
              fontWeight: 600,
              color: "#F6D794",
              marginTop: 8,
            }}
          >
            {titleEn}
          </div>
        </div>

        <MexicoMapSvg
          focus="all"
          activePins={["monterrey", "cdmx", "oaxaca", "yucatan"]}
          width={360}
        />
      </div>

      {/* 3 Region Recap Cards */}
      <div
        style={{
          display: "flex",
          gap: 28,
          opacity: cardsOpacity,
          translate: `0px ${cardsY}px`,
        }}
      >
        {[
          {
            title: "Zona Norte",
            sub: "Northern Mexico",
            color: "#E07A3D",
            es: "Frontera con EE.UU. · Ciudades industriales",
            en: "U.S. border · Monterrey, Tijuana, Chihuahua",
          },
          {
            title: "Zona Centro",
            sub: "Central Mexico",
            color: "#1F9D8B",
            es: "Historia colonial · Ciudad de México (~22M)",
            en: "Colonial architecture · Capital CDMX",
          },
          {
            title: "Zona Sureste",
            sub: "Southern & Southeastern",
            color: "#E6A82E",
            es: "Pueblos originarios · Lenguas y costumbres",
            en: "Indigenous heritage · Oaxaca, Yucatán, Chiapas",
          },
        ].map((card) => (
          <div
            key={card.title}
            style={{
              flex: 1,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderTop: `5px solid ${card.color}`,
              borderRadius: 20,
              padding: "26px 26px 28px 26px",
            }}
          >
            <div
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 32,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              {card.title}
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 19,
                fontWeight: 600,
                color: card.color,
                marginTop: 4,
              }}
            >
              {card.sub}
            </div>
            <div
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 22,
                fontWeight: 600,
                color: "#FFFFFF",
                marginTop: 18,
                lineHeight: 1.3,
              }}
            >
              {card.es}
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 18,
                fontWeight: 400,
                color: "rgba(255, 255, 255, 0.72)",
                marginTop: 6,
                lineHeight: 1.35,
              }}
            >
              {card.en}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom closing prompt */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.14)",
          paddingTop: 22,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            {closingNoteEs}
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 21,
              fontWeight: 500,
              color: "#F6D794",
              marginTop: 4,
            }}
          >
            {closingNoteEn}
          </div>
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: "#7FE4D5",
            backgroundColor: "rgba(31, 157, 139, 0.16)",
            border: "1px solid rgba(31, 157, 139, 0.45)",
            borderRadius: 14,
            padding: "14px 26px",
          }}
        >
          ¿Qué región te gustaría visitar? · Comment below!
        </div>
      </div>
    </div>
  );
};

export const OutroCard = Interactive.create({
  Component: OutroCardInner,
  layout: "absolute-fill",
  schema: {
    titleEs: {
      type: "string",
      default: "Un país diverso, una sola identidad",
      description: "Closing Spanish title",
    },
    titleEn: {
      type: "string",
      default: "One diverse country, one shared identity",
      description: "Closing English subtitle",
    },
    closingNoteEs: {
      type: "string",
      default: "¡Gracias por ver! Suscríbete para más español real.",
      description: "Closing Spanish CTA",
    },
    closingNoteEn: {
      type: "string",
      default: "Thanks for watching! Subscribe for more real Spanish conversations.",
      description: "Closing English CTA",
    },
  },
});
