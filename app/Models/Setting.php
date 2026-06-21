<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;
use Throwable;

/**
 * @property int $id
 * @property string $key
 * @property string|null $value
 */
class Setting extends Model
{
    protected $fillable = ['key', 'value'];

    /**
     * Cache key holding the merged settings map.
     */
    private const CACHE_KEY = 'settings.map';

    /**
     * Default values + the canonical list of editable keys. Anything not stored
     * in the database falls back to these, so the site always renders sensibly.
     *
     * @var array<string, string|null>
     */
    public const DEFAULTS = [
        'app_name' => 'EsEmKa',
        'app_tagline' => 'Estimasi Emisi Karbon',
        'app_description' => 'Estimasi Emisi Karbon — bersama mengurangi emisi CO₂ untuk masa depan yang lebih biru.',
        'app_logo' => null,
        'app_favicon' => null,

        // Brand/primary colour (hex) — drives the whole UI accent palette.
        'primary_color' => '#059669',

        // SEO / social sharing (Open Graph + Twitter cards).
        'seo_keywords' => 'emisi karbon, kalkulator karbon, jejak karbon, net zero, carbon footprint, lingkungan, keberlanjutan',
        'seo_og_image' => null,

        'social_facebook' => '',
        'social_instagram' => '',
        'social_twitter' => '',
        'social_youtube' => '',
        'social_tiktok' => '',
        'social_linkedin' => '',

        'contact_email' => '',
        'contact_phone' => '',
        'contact_address' => '',
    ];

    /**
     * Booted hook: clear the cached map whenever a setting row changes.
     */
    protected static function booted(): void
    {
        static::saved(fn () => self::flush());
        static::deleted(fn () => self::flush());
    }

    /**
     * All settings merged over the defaults, cached for the request lifecycle.
     *
     * Guarded so it never explodes during `migrate`/install when the table is
     * not there yet — it simply returns the defaults in that case.
     *
     * @return array<string, string|null>
     */
    public static function map(): array
    {
        // The whole call is guarded: during install/migrate the settings (or even
        // the cache) table may not exist yet — in that case we just use defaults.
        try {
            return Cache::rememberForever(self::CACHE_KEY, function (): array {
                if (! Schema::hasTable('settings')) {
                    return self::DEFAULTS;
                }

                $stored = self::query()->pluck('value', 'key')->toArray();

                return array_merge(self::DEFAULTS, $stored);
            });
        } catch (Throwable) {
            return self::DEFAULTS;
        }
    }

    /**
     * Read a single setting (falls back to defaults, then to $default).
     */
    public static function get(string $key, mixed $default = null): mixed
    {
        $value = self::map()[$key] ?? null;

        return ($value === null || $value === '') ? ($default ?? self::DEFAULTS[$key] ?? null) : $value;
    }

    /**
     * Upsert a single setting and invalidate the cache.
     */
    public static function put(string $key, mixed $value): void
    {
        self::query()->updateOrCreate(['key' => $key], ['value' => $value]);
        self::flush();
    }

    /**
     * Forget the cached settings map.
     */
    public static function flush(): void
    {
        Cache::forget(self::CACHE_KEY);
    }
}
