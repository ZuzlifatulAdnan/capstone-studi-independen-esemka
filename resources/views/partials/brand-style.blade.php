{{--
    Brand colour override. Must be included AFTER @vite so it wins the cascade
    over Tailwind's default `--color-emerald-*` variables. Recolours the whole UI
    (public + admin) from the admin-chosen primary colour.
--}}
@php
    $brandCss = \App\Support\BrandPalette::css($siteSettings['primary_color'] ?? null);
@endphp
@if ($brandCss)
    <style id="brand-palette">{!! $brandCss !!}</style>
@endif
