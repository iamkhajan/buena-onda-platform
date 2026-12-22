export const FPS = 30;

/**
 * Tightened, silence-removed clips generated non-destructively from
 * `public/hindi-spanish-1/clean-conversation.mp4` with matching 0.10–0.12s
 * visual xfade + audio acrossfade joins (0ms A/V drift):
 *
 *  `cold-open-tight.mp4` (3.74s / 112 frames @ 30fps):
 *    - 0.00s–1.96s : Maestro Jorge — "Lo que ha de pasar, pasará."
 *    - 1.96s–3.74s : Khajan — "Picture abhi baaki hai, mere dost."
 *
 *  `main-tight.mp4` (27.30s / 819 frames @ 30fps):
 *    - 0.00s–2.00s  : Maestro Jorge — "Oye Khajan, ¿qué quiere decir esta frase?"
 *    - 2.00s–7.50s  : Khajan — "Maestro, hay muchas cosas de las que no tenemos control. Y no podemos hacer nada."
 *    - 7.50s–12.95s : Khajan — "Por ejemplo, después de esta sesión, nuestra intención es publicar un video."
 *    - 12.95s–18.90s: Maestro Jorge — "Pero si no hay internet o se apaga la energía eléctrica, no tendremos ningún resultado."
 *    - 18.90s–23.90s: Maestro Jorge — "Pero pensamos positivamente que el resultado será el mejor. Lo que ha de pasar, pasará."
 *    - 23.90s–27.30s: Khajan — "Jo galat ho sakta hai, woh galat ho ke hi rahega."
 */

export const COLD_OPEN_FRAMES = 112; // 3.74s
export const MAIN_FRAMES = 819; // 27.30s

// Brand intros trimmed cleanly past opening/trailing silence while keeping full animation & chime
export const INTRO_LONG_TRIM_FRAMES = 6; // 0.20s
export const INTRO_LONG_FRAMES = 263; // 0.20s -> 8.97s (8.77s)

export const INTRO_SHORTS_TRIM_FRAMES = 4; // 0.13s
export const INTRO_SHORTS_FRAMES = 280; // 0.13s -> 9.47s (9.33s)

export const OUTRO_LONG_FRAMES = 135; // 4.50s

// Smooth TransitionSeries fade durations
export const TRANSITION_COLD_TO_INTRO = 16; // 0.53s
export const TRANSITION_INTRO_TO_MAIN = 16; // 0.53s
export const TRANSITION_MAIN_TO_OUTRO = 18; // 0.60s

export const LONG_FORM_TOTAL_FRAMES =
  COLD_OPEN_FRAMES +
  INTRO_LONG_FRAMES +
  MAIN_FRAMES +
  OUTRO_LONG_FRAMES -
  TRANSITION_COLD_TO_INTRO -
  TRANSITION_INTRO_TO_MAIN -
  TRANSITION_MAIN_TO_OUTRO; // 1279 frames (42.63s)

export const SHORT_TOTAL_FRAMES =
  COLD_OPEN_FRAMES +
  INTRO_SHORTS_FRAMES +
  MAIN_FRAMES -
  TRANSITION_COLD_TO_INTRO -
  TRANSITION_INTRO_TO_MAIN; // 1179 frames (39.30s)

export const secToFrames = (sec: number): number => Math.round(sec * FPS);
