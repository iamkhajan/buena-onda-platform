/**
 * Single source of truth for colors, titles, and reference B-roll images.
 * Edit values here to update BOTH Long-Form (16:9) and Short-Form (9:16) together.
 */

export const TOPIC_THEME = {
  backdrop: "#070A0F",
  cardBg: "rgba(13, 18, 26, 0.90)",
  titleColor: "#FFFFFF",
  subtitleColor: "#F6D794",
  tealAccent: "#1F9D8B",
  terracottaAccent: "#E07A3D",
  goldAccent: "#E6A82E",
  coralAccent: "#FF6B6B",
} as const;

export const REFERENCE_IMAGES = {
  beyondControl: "hindi-spanish-1/references/01-beyond-control.jpg",
  publishVideo: "hindi-spanish-1/references/02-publish-video.jpg",
  noInternetPower: "hindi-spanish-1/references/03-no-internet-power.jpg",
  positiveMindset: "hindi-spanish-1/references/04-positive-mindset.jpg",
  murphysLawHindi: "hindi-spanish-1/references/05-murphys-law-hindi.jpg",
} as const;

export type SceneConfig = {
  readonly id: string;
  readonly imagePath: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accentColor: string;
  readonly useHindiFont?: boolean;
};

export const SCENES = {
  question: {
    id: "question",
    imagePath: REFERENCE_IMAGES.beyondControl,
    badge: "LA PREGUNTA",
    title: "¿Qué quiere decir esta frase?",
    subtitle: "“Lo que ha de pasar, pasará”",
    accentColor: TOPIC_THEME.tealAccent,
  },
  beyondControl: {
    id: "control",
    imagePath: REFERENCE_IMAGES.beyondControl,
    badge: "01 · SIN CONTROL",
    title: "Fuera de Nuestro Control",
    subtitle: "Things outside our hands",
    accentColor: TOPIC_THEME.tealAccent,
  },
  publishVideo: {
    id: "publish",
    imagePath: REFERENCE_IMAGES.publishVideo,
    badge: "02 · EJEMPLO",
    title: "Publicar un Video",
    subtitle: "Our plan after this session",
    accentColor: TOPIC_THEME.goldAccent,
  },
  noInternetPower: {
    id: "outage",
    imagePath: REFERENCE_IMAGES.noInternetPower,
    badge: "03 · IMPREVISTOS",
    title: "Sin Internet · Sin Luz",
    subtitle: "No Wi-Fi or power outage",
    accentColor: TOPIC_THEME.coralAccent,
  },
  positiveMindset: {
    id: "positive",
    imagePath: REFERENCE_IMAGES.positiveMindset,
    badge: "04 · OPTIMISMO",
    title: "Pensar Positivamente",
    subtitle: "Lo que ha de pasar, pasará",
    accentColor: TOPIC_THEME.tealAccent,
  },
  murphysLawHindi: {
    id: "murphy",
    imagePath: REFERENCE_IMAGES.murphysLawHindi,
    badge: "05 · LEY DE MURPHY",
    title: "जो गलत हो सकता है, वो गलत हो के ही रहेगा",
    subtitle: "Murphy's Law · Hindi",
    accentColor: TOPIC_THEME.terracottaAccent,
    useHindiFont: true,
  },
} as const satisfies Record<string, SceneConfig>;
