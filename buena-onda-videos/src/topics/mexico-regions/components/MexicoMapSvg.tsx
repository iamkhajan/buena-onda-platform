import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { HEADING_FONT } from "../../../shared/fonts";

export type RegionFocus = "all" | "norte" | "centro" | "sureste" | "cdmx" | "guadalajara";

export type MapPinId =
  | "tijuana"
  | "chihuahua"
  | "monterrey"
  | "guadalajara"
  | "cdmx"
  | "oaxaca"
  | "chiapas"
  | "yucatan";

type PinDef = {
  readonly id: MapPinId;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly labelOffsetX?: number;
  readonly labelOffsetY?: number;
  readonly isCapital?: boolean;
  readonly color: string;
};

const PINS: Record<MapPinId, PinDef> = {
  tijuana: {
    id: "tijuana",
    label: "Tijuana",
    x: 45,
    y: 50,
    labelOffsetX: -4,
    labelOffsetY: -20,
    color: "#F39B62",
  },
  chihuahua: {
    id: "chihuahua",
    label: "Chihuahua",
    x: 186,
    y: 112,
    labelOffsetX: 14,
    labelOffsetY: -8,
    color: "#F39B62",
  },
  monterrey: {
    id: "monterrey",
    label: "Monterrey",
    x: 278,
    y: 154,
    labelOffsetX: 14,
    labelOffsetY: -6,
    color: "#F39B62",
  },
  guadalajara: {
    id: "guadalajara",
    label: "Guadalajara",
    x: 214,
    y: 238,
    labelOffsetX: -12,
    labelOffsetY: -18,
    color: "#38C9B4",
  },
  cdmx: {
    id: "cdmx",
    label: "CDMX",
    x: 288,
    y: 260,
    labelOffsetX: 16,
    labelOffsetY: -8,
    isCapital: true,
    color: "#FF6B6B",
  },
  oaxaca: {
    id: "oaxaca",
    label: "Oaxaca",
    x: 334,
    y: 298,
    labelOffsetX: -22,
    labelOffsetY: 28,
    color: "#F5C04C",
  },
  chiapas: {
    id: "chiapas",
    label: "Chiapas",
    x: 396,
    y: 320,
    labelOffsetX: 14,
    labelOffsetY: 16,
    color: "#F5C04C",
  },
  yucatan: {
    id: "yucatan",
    label: "Yucatán",
    x: 482,
    y: 244,
    labelOffsetX: -16,
    labelOffsetY: -20,
    color: "#F5C04C",
  },
};

type Props = {
  readonly focus: RegionFocus;
  readonly activePins?: readonly MapPinId[];
  readonly showUsBorder?: boolean;
  readonly width?: number;
};

export const MexicoMapSvg: React.FC<Props> = ({
  focus,
  activePins = [],
  showUsBorder = false,
  width = 430,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const norteActive = focus === "norte" || focus === "all";
  const centroActive = focus === "centro" || focus === "all" || focus === "cdmx" || focus === "guadalajara";
  const suresteActive = focus === "sureste" || focus === "all";

  const pulse = interpolate(Math.sin((frame / fps) * Math.PI * 2.2), [-1, 1], [0.85, 1.15]);

  const borderProgress = interpolate(frame, [6, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <svg
      width={width}
      viewBox="0 0 560 390"
      style={{ display: "block", overflow: "visible" }}
    >
      {/* Subtle ocean grid / radar glow */}
      <defs>
        <filter id="regionGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* US northern border highlight */}
      {showUsBorder ? (
        <g opacity={borderProgress}>
          <path
            d="M 38 42 L 84 54 L 152 66 L 218 86 L 268 92 L 296 132 L 314 166"
            fill="none"
            stroke="#FFDF9E"
            strokeWidth={4}
            strokeDasharray="10 7"
            strokeLinecap="round"
          />
          <text
            x={276}
            y={50}
            textAnchor="middle"
            fill="#FFDF9E"
            fontFamily={HEADING_FONT}
            fontSize={16}
            fontWeight={700}
            letterSpacing="0.1em"
          >
            ESTADOS UNIDOS · USA
          </text>
        </g>
      ) : null}

      {/* ZONA NORTE: Baja California Peninsula */}
      <path
        d="M 38 42 L 62 46 L 80 104 L 108 164 L 112 204 L 98 208 L 82 162 L 58 112 L 40 66 Z"
        fill={norteActive ? "#E07A3D" : "rgba(255, 255, 255, 0.13)"}
        stroke={norteActive ? "#FFD2B2" : "rgba(255, 255, 255, 0.25)"}
        strokeWidth={norteActive ? 2.4 : 1.3}
        opacity={norteActive ? 0.96 : 0.65}
        filter={norteActive && focus === "norte" ? "url(#regionGlow)" : undefined}
      />

      {/* ZONA NORTE: Mainland North (Sonora, Chihuahua, Coahuila, Nuevo León, Tamaulipas, Durango, Sinaloa) */}
      <path
        d="M 84 54 L 152 66 L 218 86 L 268 92 L 296 132 L 312 174 L 308 198 L 266 202 L 222 194 L 182 204 L 148 196 L 122 152 L 98 104 Z"
        fill={norteActive ? "#E07A3D" : "rgba(255, 255, 255, 0.13)"}
        stroke={norteActive ? "#FFD2B2" : "rgba(255, 255, 255, 0.25)"}
        strokeWidth={norteActive ? 2.4 : 1.3}
        opacity={norteActive ? 0.96 : 0.65}
        filter={norteActive && focus === "norte" ? "url(#regionGlow)" : undefined}
      />

      {/* ZONA CENTRO (Jalisco, Bajío, EdoMex, CDMX, Puebla, Veracruz north) */}
      <path
        d="M 148 196 L 182 204 L 222 194 L 266 202 L 308 198 L 328 226 L 354 248 L 336 272 L 306 280 L 266 286 L 242 286 L 210 264 L 182 246 L 164 222 Z"
        fill={centroActive ? "#1F9D8B" : "rgba(255, 255, 255, 0.13)"}
        stroke={centroActive ? "#B2F5EA" : "rgba(255, 255, 255, 0.25)"}
        strokeWidth={centroActive ? 2.4 : 1.3}
        opacity={centroActive ? 0.96 : 0.65}
        filter={centroActive && (focus === "centro" || focus === "cdmx") ? "url(#regionGlow)" : undefined}
      />

      {/* ZONA SURESTE (Oaxaca, Chiapas, Tabasco, Campeche, Yucatán, Quintana Roo) */}
      <path
        d="M 242 286 L 266 286 L 306 280 L 336 272 L 354 248 L 378 272 L 414 274 L 444 238 L 488 220 L 520 226 L 510 278 L 478 298 L 456 296 L 444 316 L 424 334 L 404 352 L 372 332 L 334 316 L 284 306 Z"
        fill={suresteActive ? "#E6A82E" : "rgba(255, 255, 255, 0.13)"}
        stroke={suresteActive ? "#FFF0C2" : "rgba(255, 255, 255, 0.25)"}
        strokeWidth={suresteActive ? 2.4 : 1.3}
        opacity={suresteActive ? 0.96 : 0.65}
        filter={suresteActive && focus === "sureste" ? "url(#regionGlow)" : undefined}
      />

      {/* Region short labels when showing all 3 */}
      {focus === "all" ? (
        <g fontFamily={HEADING_FONT} fontWeight={800} fontSize={18} textAnchor="middle">
          <text x={200} y={142} fill="#FFFFFF" style={{ textShadow: "0 2px 6px rgba(0,0,0,0.6)" }}>
            NORTE
          </text>
          <text x={222} y={240} fill="#FFFFFF" style={{ textShadow: "0 2px 6px rgba(0,0,0,0.6)" }}>
            CENTRO
          </text>
          <text x={426} y={294} fill="#14181F">
            SURESTE
          </text>
        </g>
      ) : null}

      {/* Animated City / State Pins */}
      {activePins.map((pinId, idx) => {
        const pin = PINS[pinId];
        const delay = 8 + idx * 8;
        const pop = interpolate(frame, [delay, delay + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.6)),
        });

        const lx = pin.x + (pin.labelOffsetX ?? 14);
        const ly = pin.y + (pin.labelOffsetY ?? -10);

        return (
          <g key={pin.id} opacity={pop}>
            {/* Pulsing outer ring */}
            <circle
              cx={pin.x}
              cy={pin.y}
              r={(pin.isCapital ? 14 : 11) * pulse}
              fill={pin.color}
              opacity={0.28}
            />
            {/* Core pin */}
            <circle
              cx={pin.x}
              cy={pin.y}
              r={pin.isCapital ? 7.5 : 6}
              fill={pin.color}
              stroke="#FFFFFF"
              strokeWidth={2.2}
            />
            {/* Label pill */}
            <g>
              <rect
                x={lx - 8}
                y={ly - 16}
                width={pin.label.length * 8.8 + 18}
                height={24}
                rx={6}
                fill="rgba(12, 16, 22, 0.9)"
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth={1}
              />
              <text
                x={lx + 1}
                y={ly + 1}
                fill="#FFFFFF"
                fontFamily={HEADING_FONT}
                fontSize={15}
                fontWeight={700}
              >
                {pin.label}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
};
