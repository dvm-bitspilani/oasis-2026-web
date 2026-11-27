import hamLine from "./hamLine.svg";
import navCircle from "./navCircle.svg";
import navSan from "./navSan.svg";
import sandBottom from "./ham/sandBottom.webp";
import sandAbove from "./ham/sandAbove.webp";
import board from "./ham/board.webp";
import guitarBook from "./ham/guitarBook.webp";
import trunkStuff from "./ham/trunkStuff.webp";
import lidInner from "./ham/lidInner.webp";
import lidDome from "./ham/lidDome.webp";
import lidEdge from "./ham/lidEdge.webp";
import chestWell from "./ham/chestWell.webp";
import chestBase from "./ham/chestBase.webp";
import bgHome from "./home/bg.jpg";
// Same URLs as the @font-face rules in index.css, so warming them here fills the
// cache the browser uses for the real font loads (no second download).
const Syamsiah = "/fonts/Syamsiah-Arabic.woff2";
const EB = "/fonts/EBGaramond-Medium.woff2";
const Cinzel = "/fonts/Cinzel-VariableFont_wght.woff2";

// Static images are served by the "oasis-2026-static" Cloudflare Worker (see cdn/).
const CLD = "https://static.bits-oasis.org/";
// Plain URL
const cld = (path: string) => CLD + path;
// Kept for call-site compatibility: the static host serves originals, so the
// width hint is unused (Cloudinary used to resize/re-encode here).
const cldOpt = (path: string, _w?: number) => CLD + path;

// ---------- Home ----------
export const camel1 = cld("camel1.svg");
export const camel2 = cld("camel2.svg");
export const Castle = cld("castlefinal2.png");
export const cloudBig = cld("cloudBig.svg");
export const cloudSmall = cld("cloudSmall.svg");
export const cloudThree = cld("cloudThree.svg");
export const LogoOasis = cld("LogoOasisi.webp");
export const Moon = cld("Moon.webp");
export const sandImg = cld("sandfinal.webp");

// ---------- Registration (optimized) ----------
export const RegBg = cldOpt("RegBg.png", 1920);
export const leftbottom = cldOpt("leftbottom.png", 800);
export const rightbottom = cldOpt("rightbottom.png", 800);
export const lefttop = cldOpt("lefttop.png", 800);
export const righttop = cldOpt("righttop.png", 800);
export const book = cldOpt("book.png", 1200);
export const buttonBg = cldOpt("buttonbg.png", 600);
export const inputBg = cldOpt("inputBg.png", 800);
export const btn = cldOpt("btn.png", 600);
export const searchBg = cldOpt("searchBg.png", 800);
export const line = cldOpt("line.png", 800);
export const wheel = cldOpt("wheel.png", 800);
export const modalFrame = cldOpt("modalFrame.webp", 1400);
export const modalFrameMobile = cldOpt("modalFrameMobile.webp", 800);
export const closedBook = cldOpt("closedBook.webp", 1000);
export const Scroll1 = cldOpt("instructionsScroll.webp", 1000);
export const Scroll2 = cldOpt("instructionsScrollLong.webp", 1000);
export const googleButton = cld("googleReg.svg"); // svg: no transform

// ---------- Lists ----------
export const HOME_ASSETS = [
  bgHome, Castle, cloudBig, cloudSmall, cloudThree, LogoOasis, Moon, sandImg,
];

export const MENU_ASSETS = [
  hamLine, navCircle, sandBottom, sandAbove, board, guitarBook,
  trunkStuff, lidInner, lidDome, lidEdge, chestWell, chestBase,
];

export const REG_ASSETS_DESKTOP = [
  RegBg, leftbottom, rightbottom, lefttop, righttop, book, buttonBg, inputBg,
  btn, searchBg, line, wheel, modalFrame, closedBook, Scroll1, Scroll2, googleButton,
];

export const REG_ASSETS_MOBILE = [
  RegBg, leftbottom, rightbottom, lefttop, righttop, book, buttonBg, inputBg,
  btn, searchBg, line, wheel, modalFrameMobile, closedBook, Scroll1, Scroll2, googleButton,
];

export const FONT_ASSETS = [Syamsiah, EB, Cinzel];

export const isMobileViewport = () => window.innerWidth <= 768;

export const getRegAssets = () =>
  isMobileViewport() ? REG_ASSETS_MOBILE : REG_ASSETS_DESKTOP;

export const getPreloaderAssets = () => {
  const mobile = isMobileViewport();
  return [
    ...HOME_ASSETS,
    ...(mobile ? [] : [camel1, camel2]),
    ...MENU_ASSETS,
    ...(mobile ? [] : [navSan]),
    ...getRegAssets(),
    ...FONT_ASSETS,
  ];
};