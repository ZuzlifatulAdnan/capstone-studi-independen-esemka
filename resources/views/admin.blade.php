<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        @include('partials.head-meta')

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/admin/main.tsx'])
        @include('partials.brand-style')
        <x-inertia::head>
            <title>Admin - {{ $siteSettings['app_name'] ?? config('app.name', 'EsEmKa') }}</title>
        </x-inertia::head>
    </head>
    <body class="min-h-screen bg-slate-100 font-sans text-slate-800 antialiased">
        <x-inertia::app />
    </body>
</html>
