/**
 * JS mirror of App\Support\BrandPalette — generates a Tailwind-style ramp from a
 * single brand colour so the admin can preview the primary colour live before
 * saving. The server re-renders the same ramp on the next full page load.
 */
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

function normalize(hex: string): string | null {
    let h = hex.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(h)) h = h.split('').map((c) => c + c).join('');
    return /^[0-9a-fA-F]{6}$/.test(h) ? '#' + h.toLowerCase() : null;
}

function hexToHsl(hex: string): [number, number, number] {
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    const l = (max + min) / 2;

    if (delta === 0) return [0, 0, l * 100];

    const s = delta / (1 - Math.abs(2 * l - 1));
    let hue: number;
    if (max === r) hue = 60 * (((g - b) / delta) % 6);
    else if (max === g) hue = 60 * ((b - r) / delta + 2);
    else hue = 60 * ((r - g) / delta + 4);
    if (hue < 0) hue += 360;

    return [hue, s * 100, l * 100];
}

function lightnessFor(shade: number, l0: number): number {
    const lighter: Record<number, number> = { 600: 0, 500: 0.16, 400: 0.36, 300: 0.54, 200: 0.72, 100: 0.86, 50: 0.94 };
    const darker: Record<number, number> = { 700: 0.18, 800: 0.37, 900: 0.52, 950: 0.74 };
    if (shade <= 600) return l0 + (96 - l0) * lighter[shade];
    return Math.max(8, l0 - (l0 - 10) * darker[shade]);
}

/** Default emerald — when chosen, keep Tailwind's native ramp (no override). */
const DEFAULT = '#059669';

/** Build the `:root { … }` override CSS for the given hex colour, or '' if invalid/default. */
export function brandPaletteCss(hex: string): string {
    const norm = normalize(hex);
    if (!norm || norm === DEFAULT) return '';

    const [h, s, l] = hexToHsl(norm);
    let out = '';
    for (const shade of SHADES) {
        const shadeL = lightnessFor(shade, l);
        const shadeS = shade <= 100 ? s * 0.9 : s;
        out += `--color-emerald-${shade}:hsl(${h.toFixed(1)} ${shadeS.toFixed(1)}% ${shadeL.toFixed(1)}%);`;
    }
    return `:root{${out}}`;
}
