{{--
    Shared <head> branding + SEO meta, driven by the site settings (admin-editable).
    Included by both the public (Vue) and admin (React) root templates.
--}}
@php
    use Illuminate\Support\Str;

    $s = $siteSettings ?? [];
    $appName = $s['app_name'] ?? config('app.name', 'EsEmKa');
    $tagline = $s['app_tagline'] ?? 'Estimasi Emisi Karbon';
    $description = $s['app_description'] ?? '';
    $keywords = $s['seo_keywords'] ?? '';
    $favicon = $s['app_favicon'] ?? null;
    $ogImage = $s['seo_og_image'] ?: ($s['app_logo'] ?? null);
@endphp

{{-- Favicon (admin-uploaded, falls back to the bundled defaults) --}}
@if ($favicon)
    <link rel="icon" href="{{ $favicon }}">
    <link rel="apple-touch-icon" href="{{ $favicon }}">
@else
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
@endif

{{-- Primary SEO --}}
<meta name="description" content="{{ $description }}">
@if ($keywords)
    <meta name="keywords" content="{{ $keywords }}">
@endif
<meta name="author" content="{{ $appName }}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="{{ $s['primary_color'] ?? '#059669' }}">
<link rel="canonical" href="{{ url()->current() }}">

{{-- Open Graph (Facebook, WhatsApp, LinkedIn …) --}}
<meta property="og:site_name" content="{{ $appName }}">
<meta property="og:title" content="{{ $appName }} | {{ $tagline }}">
<meta property="og:description" content="{{ $description }}">
<meta property="og:type" content="website">
<meta property="og:url" content="{{ url()->current() }}">
<meta property="og:locale" content="id_ID">
@if ($ogImage)
    <meta property="og:image" content="{{ url($ogImage) }}">
@endif

{{-- Twitter / X card --}}
<meta name="twitter:card" content="{{ $ogImage ? 'summary_large_image' : 'summary' }}">
<meta name="twitter:title" content="{{ $appName }} | {{ $tagline }}">
<meta name="twitter:description" content="{{ $description }}">
@if ($ogImage)
    <meta name="twitter:image" content="{{ url($ogImage) }}">
@endif
@if (! empty($s['social_twitter']))
    <meta name="twitter:site" content="{{ '@'.Str::afterLast(rtrim($s['social_twitter'], '/'), '/') }}">
@endif
