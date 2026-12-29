export const clamp = (v: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, v));

export const prog = (t: number, start: number, end: number) =>
  clamp((t - start) / Math.max(0.0001, end - start));

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export const easeOutCubic = (p: number) => {
  const x = clamp(p);
  return 1 - Math.pow(1 - x, 3);
};

export const easeInCubic = (p: number) => {
  const x = clamp(p);
  return x * x * x;
};

export const easeInOutCubic = (p: number) => {
  const x = clamp(p);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const easeOutQuart = (p: number) => {
  const x = clamp(p);
  return 1 - Math.pow(1 - x, 4);
};

export const easeOutExpo = (p: number) => {
  const x = clamp(p);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
};

export const easeOutBack = (p: number, overshoot = 1.65) => {
  const x = clamp(p) - 1;
  return 1 + (overshoot + 1) * x * x * x + overshoot * x * x;
};

export const easeInOutQuint = (p: number) => {
  const x = clamp(p);
  return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
};

export const FONT_DISPLAY = "'Anton', 'Montserrat', sans-serif";
export const FONT_SANS = "'Montserrat', 'Inter', -apple-system, sans-serif";
export const FONT_BODY = "'Inter', 'Montserrat', sans-serif";
export const FONT_SERIF = "'Playfair Display', Georgia, serif";
export const FONT_MONO = "'Space Mono', monospace";

export const COLORS = {
  violetDeep: "#2A0460",
  violetDark: "#431094",
  violet: "#6B1ED9",
  violetBright: "#8A3FFC",
  violetGlow: "#A855F7",
  ink: "#16072B",
  inkSoft: "#2E1547",
  white: "#FFFFFF",
  cream: "#FBF8F3",
  blush: "#FBEFF1",
  yellowHi: "#FFE600",
  pinkSoft: "#F38BAE",
  peach: "#F9A58B",
};
