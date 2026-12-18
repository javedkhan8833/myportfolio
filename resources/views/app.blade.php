<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="color-scheme" content="light dark">
        <script>
            try {
                const stored = localStorage.getItem('appearance');
                const meta = document.querySelector('meta[name="color-scheme"]');
                if (stored === 'dark' || stored === 'light') {
                    if (meta) meta.setAttribute('content', stored);
                    document.documentElement.classList.toggle('dark', stored === 'dark');
                } else {
                    if (meta) meta.setAttribute('content', 'light dark');
                    document.documentElement.classList.toggle(
                        'dark',
                        window.matchMedia('(prefers-color-scheme: dark)').matches
                    );
                }
            } catch (e) {}
        </script>

        <title inertia>{{ config('app.name', 'Portfolio') }}</title>

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
