/**
 * Fonts used by the pre-redesign inner pages (/services, /gallery, /contact).
 * They load only on those routes, so the redesigned homepage ships one font, and
 * they are not preloaded, so they never compete with a page's main image.
 * Delete this file once REBUILD_PLAN PR 4 restyles the inner pages.
 */
import { Plus_Jakarta_Sans, Work_Sans, Playfair_Display, Bebas_Neue, Montserrat, Cormorant_Garamond } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-montserrat", weight: ["400", "500", "600", "700", "800"], display: "swap", preload: false });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-inter", weight: ["300", "400", "500", "600", "700"], display: "swap", preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["400", "700"], display: "swap", preload: false });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], variable: "--font-bebas", weight: ["400"], display: "swap", preload: false });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat-title", weight: ["400", "500", "600", "700", "800", "900"], display: "swap", preload: false });
const cormorantGaramond = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant", weight: ["300", "400", "500", "600", "700"], display: "swap", preload: false });

/** Put on the wrapper of a legacy page: defines the font variables and the body font. */
export const legacyFontClass = [
  workSans.variable,
  plusJakartaSans.variable,
  playfair.variable,
  bebasNeue.variable,
  montserrat.variable,
  cormorantGaramond.variable,
  "legacy-page",
].join(" ");
