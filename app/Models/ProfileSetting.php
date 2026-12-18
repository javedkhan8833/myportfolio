<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProfileSetting extends Model
{
    use HasFactory;

    public const ACCENT_COLORS = [
        'indigo',
        'violet',
        'emerald',
        'amber',
        'rose',
        'sky',
    ];

    protected $fillable = [
        'site_name',
        'full_name',
        'role_title',
        'avatar_url',
        'accent_color',
        'headline',
        'bio',
        'location',
        'availability_status',
        'email',
        'phone',
        'github_url',
        'linkedin_url',
        'x_url',
        'website_url',
        'resume_url',
        'skills',
        'stats',
        'services',
        'footer_text',
    ];

    protected function casts(): array
    {
        return [
            'skills' => 'array',
            'stats' => 'array',
            'services' => 'array',
        ];
    }

    public static function current(): self
    {
        return self::query()->first() ?? new self([
            'site_name' => config('portfolio.site_name', 'Developer Portfolio'),
            'full_name' => config('portfolio.defaults.full_name', 'Your Name'),
            'role_title' => config('portfolio.defaults.role_title', 'Full-Stack Software Engineer'),
            'avatar_url' => null,
            'accent_color' => config('portfolio.accent_color', 'indigo'),
            'headline' => config('portfolio.defaults.headline'),
            'bio' => config('portfolio.defaults.bio'),
            'location' => config('portfolio.defaults.location', 'Remote · Worldwide'),
            'availability_status' => config('portfolio.defaults.availability_status', 'Available for new opportunities'),
            'email' => config('portfolio.defaults.email', 'hello@example.com'),
            'phone' => config('portfolio.defaults.phone'),
            'github_url' => 'https://github.com/your-username',
            'linkedin_url' => 'https://linkedin.com/in/your-profile',
            'x_url' => null,
            'website_url' => null,
            'resume_url' => null,
            'skills' => ['Laravel', 'PHP', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'SQLite', 'PostgreSQL', 'Docker'],
            'stats' => [
                ['value' => '5+', 'label' => 'Years Experience'],
                ['value' => '25+', 'label' => 'Projects Delivered'],
                ['value' => '99.9%', 'label' => 'Uptime Focus'],
            ],
            'services' => [
                [
                    'title' => 'Full-Stack Web Apps',
                    'description' => 'End-to-end Laravel, Inertia, and React applications engineered for speed, security, and maintainability.',
                ],
                [
                    'title' => 'UI Engineering & Design Systems',
                    'description' => 'Accessible, responsive component libraries and polished interfaces built with Tailwind CSS and shadcn/ui.',
                ],
                [
                    'title' => 'Architecture & Performance',
                    'description' => 'Database tuning, clean API design, automated test suites, and production-ready deployment workflows.',
                ],
            ],
            'footer_text' => config('portfolio.defaults.footer_text', 'Crafted with Laravel, React & shadcn/ui.'),
        ]);
    }
}
