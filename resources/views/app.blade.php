<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title inertia>{{ config('app.name', 'Rangla Charkha') }}</title>
        <link rel="icon" type="image/png" href="/images/logo.png">
        <style>
            html{scroll-behavior:smooth;overflow-x:hidden}
            body{overflow-x:hidden}
            #preloader{position:fixed;inset:0;z-index:99999;background:#0d0d0d;display:flex;align-items:center;justify-content:center;transition:opacity 0.5s ease,visibility 0.5s ease}
            #preloader.loaded{opacity:0;visibility:hidden;pointer-events:none}
            .preloader-dots{display:flex;gap:14px;align-items:center;justify-content:center}
            .preloader-dot{width:18px;height:18px;border-radius:50%;background:#DC5960;animation:preloader-bounce 0.6s ease-in-out infinite}
            .preloader-dot:nth-child(1){animation-delay:0s}
            .preloader-dot:nth-child(2){animation-delay:0.15s}
            .preloader-dot:nth-child(3){animation-delay:0.3s}
            @keyframes preloader-bounce{0%,80%,100%{transform:scale(0.6);opacity:0.5}40%{transform:scale(1);opacity:1}}
        </style>

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">

        @routes
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="font-sans antialiased overflow-x-hidden">
        <div id="preloader" aria-hidden="true">
            <div class="preloader-dots">
                <span class="preloader-dot"></span>
                <span class="preloader-dot"></span>
                <span class="preloader-dot"></span>
            </div>
        </div>
        @inertia
    </body>
</html>
