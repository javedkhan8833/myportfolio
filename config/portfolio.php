<?php

return [
    'site_name' => env('PORTFOLIO_SITE_NAME', 'Developer Portfolio'),
    'accent_color' => env('PORTFOLIO_ACCENT_COLOR', 'indigo'),

    'admin' => [
        'name' => env('PORTFOLIO_ADMIN_NAME', 'Portfolio Owner'),
        'email' => env('PORTFOLIO_ADMIN_EMAIL', 'admin@example.com'),
        'password' => env('PORTFOLIO_ADMIN_PASSWORD', 'password'),
    ],

    'defaults' => [
        'full_name' => env('PORTFOLIO_OWNER_NAME', 'Your Name'),
        'role_title' => env('PORTFOLIO_OWNER_ROLE', 'Full-Stack Software Engineer'),
        'headline' => env('PORTFOLIO_HEADLINE', 'Designing & engineering modern web products that scale'),
        'bio' => env(
            'PORTFOLIO_BIO',
            'I help ambitious teams and founders turn complex ideas into fast, reliable, and beautifully crafted web applications. Customize this bio, your projects, services, and contact details directly from the Admin Dashboard.'
        ),
        'location' => env('PORTFOLIO_LOCATION', 'Remote · Worldwide'),
        'availability_status' => env('PORTFOLIO_AVAILABILITY', 'Available for new opportunities'),
        'email' => env('PORTFOLIO_CONTACT_EMAIL', 'hello@example.com'),
        'phone' => env('PORTFOLIO_CONTACT_PHONE', '+1 (555) 010-2030'),
        'footer_text' => env('PORTFOLIO_FOOTER_TEXT', 'Crafted with Laravel, React & shadcn/ui.'),
    ],
];
