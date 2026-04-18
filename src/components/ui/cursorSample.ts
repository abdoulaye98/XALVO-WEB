/** Parse rgb/rgba() or #hex to components. */
export function parseCssColor(input: string): { r: number; g: number; b: number; a: number } | null {
  const s = input.trim();
  if (!s || s === "transparent") return null;

  const rgba = s.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*\/\s*([\d.]+))?(?:\s*,\s*([\d.]+))?\s*\)$/i,
  );
  if (rgba) {
    const r = Number(rgba[1]);
    const g = Number(rgba[2]);
    const b = Number(rgba[3]);
    const a =
      rgba[4] !== undefined
        ? Number(rgba[4])
        : rgba[5] !== undefined
          ? Number(rgba[5])
          : 1;
    return { r, g, b, a };
  }

  let hex = s;
  if (hex.startsWith("#")) hex = hex.slice(1);
  if (hex.length === 3) {
    return {
      r: parseInt(hex[0] + hex[0], 16),
      g: parseInt(hex[1] + hex[1], 16),
      b: parseInt(hex[2] + hex[2], 16),
      a: 1,
    };
  }
  if (hex.length === 6 || hex.length === 8) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
    if ([r, g, b].some((n) => Number.isNaN(n))) return null;
    return { r, g, b, a };
  }

  return null;
}

function averageColors(strings: string[]): { r: number; g: number; b: number } | null {
  const parsed = strings.map(parseCssColor).filter(Boolean) as { r: number; g: number; b: number; a: number }[];
  if (!parsed.length) return null;
  let r = 0;
  let g = 0;
  let b = 0;
  let w = 0;
  for (const c of parsed) {
    const weight = c.a;
    r += c.r * weight;
    g += c.g * weight;
    b += c.b * weight;
    w += weight;
  }
  if (w < 0.001) return null;
  return { r: Math.round(r / w), g: Math.round(g / w), b: Math.round(b / w) };
}

function colorsFromGradient(bgImage: string): string[] {
  if (!bgImage || bgImage === "none") return [];
  const out: string[] = [];
  const re = /(#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\))/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(bgImage)) !== null) out.push(m[1]);
  return out;
}

function luminance255(r: number, g: number, b: number): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Keep sampled hue but nudge toward visible on very dark / very light surfaces */
export function normalizeForCursor(r: number, g: number, b: number): { r: number; g: number; b: number } {
  const L = luminance255(r, g, b);
  if (L < 48) {
    const t = 0.42;
    return {
      r: Math.round(r + (255 - r) * t),
      g: Math.round(g + (255 - g) * t),
      b: Math.round(b + (255 - b) * t),
    };
  }
  if (L > 215) {
    const t = 0.18;
    return {
      r: Math.round(r * (1 - t)),
      g: Math.round(g * (1 - t)),
      b: Math.round(b * (1 - t)),
    };
  }
  return { r, g, b };
}

const DEFAULT_RGB = { r: 245, g: 244, b: 240 };

/**
 * Best-effort color under (x, y): walks elementsFromPoint for solid bg, gradient stops, or text color.
 */
export function sampleColorAt(clientX: number, clientY: number): { r: number; g: number; b: number } {
  let stack: Element[];
  try {
    stack = document.elementsFromPoint(clientX, clientY);
  } catch {
    return DEFAULT_RGB;
  }
  if (!stack?.length) return DEFAULT_RGB;

  for (const el of stack) {
    if (!(el instanceof HTMLElement)) continue;
    const cs = getComputedStyle(el);

    const bgColor = parseCssColor(cs.backgroundColor);
    if (bgColor && bgColor.a > 0.06) {
      return normalizeForCursor(bgColor.r, bgColor.g, bgColor.b);
    }

    const bgImage = cs.backgroundImage;
    if (bgImage && bgImage !== "none" && /gradient/i.test(bgImage)) {
      const avg = averageColors(colorsFromGradient(bgImage));
      if (avg) return normalizeForCursor(avg.r, avg.g, avg.b);
    }

    const fg = parseCssColor(cs.color);
    if (fg && fg.a > 0.35 && fg.r + fg.g + fg.b > 15) {
      return normalizeForCursor(fg.r, fg.g, fg.b);
    }
  }

  const root = getComputedStyle(document.documentElement);
  const token = root.getPropertyValue("--x-bg").trim();
  const fromToken = token ? parseCssColor(token) : null;
  if (fromToken && fromToken.a > 0.04) {
    return normalizeForCursor(fromToken.r, fromToken.g, fromToken.b);
  }

  return DEFAULT_RGB;
}
