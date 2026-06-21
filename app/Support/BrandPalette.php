<?php

namespace App\Support;

/**
 * Generates a full Tailwind-style colour ramp from a single brand colour and
 * emits it as a CSS-variable override.
 *
 * The public/admin UIs are styled with Tailwind `emerald-*` utilities, which in
 * Tailwind v4 resolve to `var(--color-emerald-<shade>)`. By redefining those
 * variables we recolour the whole site from one admin-chosen colour — without
 * touching a single class. The chosen colour is anchored to shade 600 (the main
 * call-to-action colour); lighter/darker shades are derived around it.
 */
class BrandPalette
{
    /** @var list<int> */
    private const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

    /** Default emerald — when chosen, keep Tailwind's native ramp (no override). */
    private const DEFAULT = '#059669';

    /**
     * Build the `:root { … }` override CSS for the given hex colour.
     * Returns an empty string when the colour is missing/invalid (keeps default).
     */
    public static function css(?string $hex): string
    {
        $hex = self::normalize($hex);

        if ($hex === null || $hex === self::DEFAULT) {
            return '';
        }

        [$h, $s, $l] = self::hexToHsl($hex);

        $lines = '';
        foreach (self::SHADES as $shade) {
            $shadeL = self::lightnessFor($shade, $l);
            $shadeS = $shade <= 100 ? $s * 0.9 : $s;            // soften the lightest tints
            $lines .= sprintf('--color-emerald-%d:hsl(%.1f %.1f%% %.1f%%);', $shade, $h, $shadeS, $shadeL);
        }

        return ':root{'.$lines.'}';
    }

    /**
     * Lightness (0–100) for a shade, anchoring shade 600 to the chosen colour.
     */
    private static function lightnessFor(int $shade, float $l0): float
    {
        // How far each shade moves toward white (lighter) or near-black (darker).
        $lighter = [600 => 0.0, 500 => 0.16, 400 => 0.36, 300 => 0.54, 200 => 0.72, 100 => 0.86, 50 => 0.94];
        $darker = [700 => 0.18, 800 => 0.37, 900 => 0.52, 950 => 0.74];

        if ($shade <= 600) {
            return $l0 + (96 - $l0) * $lighter[$shade];
        }

        return max(8, $l0 - ($l0 - 10) * $darker[$shade]);
    }

    /**
     * Normalise "#abc" / "abc" / "#aabbcc" to "#aabbcc", or null if invalid.
     */
    public static function normalize(?string $hex): ?string
    {
        if (! is_string($hex)) {
            return null;
        }

        $hex = ltrim(trim($hex), '#');

        if (preg_match('/^[0-9a-fA-F]{3}$/', $hex)) {
            $hex = $hex[0].$hex[0].$hex[1].$hex[1].$hex[2].$hex[2];
        }

        return preg_match('/^[0-9a-fA-F]{6}$/', $hex) ? '#'.strtolower($hex) : null;
    }

    /**
     * Convert "#rrggbb" to [hue 0–360, saturation 0–100, lightness 0–100].
     *
     * @return array{0: float, 1: float, 2: float}
     */
    private static function hexToHsl(string $hex): array
    {
        $hex = ltrim($hex, '#');
        $r = hexdec(substr($hex, 0, 2)) / 255;
        $g = hexdec(substr($hex, 2, 2)) / 255;
        $b = hexdec(substr($hex, 4, 2)) / 255;

        $max = max($r, $g, $b);
        $min = min($r, $g, $b);
        $delta = $max - $min;
        $l = ($max + $min) / 2;

        if ($delta == 0.0) {
            return [0.0, 0.0, $l * 100];
        }

        $s = $delta / (1 - abs(2 * $l - 1));

        $h = match ($max) {
            $r => 60 * fmod(($g - $b) / $delta, 6),
            $g => 60 * (($b - $r) / $delta + 2),
            default => 60 * (($r - $g) / $delta + 4),
        };

        if ($h < 0) {
            $h += 360;
        }

        return [$h, $s * 100, $l * 100];
    }
}
