import { loadFont as loadHind } from "@remotion/google-fonts/Hind";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

const heading = loadPlusJakartaSans("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const body = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const hindi = loadHind("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["devanagari", "latin"],
});

export const HEADING_FONT = heading.fontFamily;
export const BODY_FONT = body.fontFamily;
export const HINDI_FONT = hindi.fontFamily;
