<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        @include('partials.head-meta')

        @fonts

        @vite(['resources/css/app.css', 'resources/js/public/main.ts'])
        @include('partials.brand-style')
        <x-inertia::head>
            <title>{{ ($siteSettings['app_name'] ?? config('app.name', 'EsEmKa')).' | '.($siteSettings['app_tagline'] ?? 'Estimasi Emisi Karbon') }}</title>
        </x-inertia::head>
    </head>
    <body class="min-h-screen bg-white font-sans text-slate-800 antialiased">
        <x-inertia::app />
    </body>
</html>
