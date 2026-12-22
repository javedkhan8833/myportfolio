<?php

namespace Database\Seeders;

use App\Models\Certification;
use App\Models\ContactMessage;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database with generic white-label starter data.
     */
    public function run(): void
    {
        User::query()->firstOrCreate(
            ['email' => config('portfolio.admin.email', 'admin@example.com')],
            [
                'name' => config('portfolio.admin.name', 'Portfolio Owner'),
                'password' => Hash::make(config('portfolio.admin.password', 'password')),
                'email_verified_at' => now(),
            ]
        );
        // just comment

        if (ProfileSetting::query()->count() === 0) {
            ProfileSetting::create([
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
                'x_url' => 'https://x.com/your-handle',
                'website_url' => 'https://yourdomain.com',
                'resume_url' => null,
                'skills' => [
                    'Laravel',
                    'PHP 8',
                    'React',
                    'TypeScript',
                    'Inertia.js',
                    'Tailwind CSS',
                    'shadcn/ui',
                    'PostgreSQL',
                    'SQLite',
                    'Docker',
                    'CI/CD',
                    'Web Accessibility',
                ],
                'stats' => [
                    ['value' => '5+', 'label' => 'Years Experience'],
                    ['value' => '25+', 'label' => 'Projects Shipped'],
                    ['value' => '99.9%', 'label' => 'Reliability Target'],
                ],
                'services' => [
                    [
                        'title' => 'Full-Stack Applications',
                        'description' => 'End-to-end Laravel and React web products built with clean architecture, strong security, and fast performance.',
                    ],
                    [
                        'title' => 'UI Engineering & Design Systems',
                        'description' => 'Polished, accessible interfaces and reusable component libraries crafted with Tailwind CSS and shadcn/ui.',
                    ],
                    [
                        'title' => 'API & Performance Tuning',
                        'description' => 'Scalable backend services, database optimization, automated test coverage, and zero-downtime deployments.',
                    ],
                ],
                'footer_text' => config('portfolio.defaults.footer_text', 'Crafted with Laravel, React & shadcn/ui.'),
            ]);
        }

        $projects = [
            [
                'title' => 'SaaS Analytics Workspace',
                'slug' => 'saas-analytics-workspace',
                'summary' => 'Real-time product telemetry, funnel insights, and cohort reporting dashboard for engineering teams.',
                'description' => "A sample full-stack case study you can edit or replace from Admin > Projects.\n\nKey highlights:\n- Built an event ingestion pipeline in Laravel capable of handling high-throughput batched writes.\n- Crafted a responsive React + shadcn/ui analytics interface with keyboard-accessible filters and CSV export.\n- Added role-based workspace permissions, audit logs, and automated digest summaries.",
                'category' => 'Full-Stack',
                'tech_stack' => ['Laravel', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
                'live_url' => 'https://example.com/analytics-demo',
                'repo_url' => 'https://github.com/your-username/analytics-workspace',
                'featured' => true,
                'published' => true,
                'sort_order' => 1,
                'completed_at' => '2026',
            ],
            [
                'title' => 'Client Billing & Retainers',
                'slug' => 'client-billing-retainers',
                'summary' => 'Automated invoicing, recurring retainers, and branded client portals for studios and agencies.',
                'description' => "A sample billing platform case study ready to be customized with your own work.\n\nKey highlights:\n- Multi-currency invoice engine with deterministic tax rules and downloadable PDFs.\n- Frictionless client portal with payment tracking and automated reminders.\n- Idempotent webhook processing and comprehensive PHPUnit test coverage.",
                'category' => 'Full-Stack',
                'tech_stack' => ['Laravel', 'Inertia.js', 'React', 'shadcn/ui', 'SQLite'],
                'live_url' => 'https://example.com/billing-demo',
                'repo_url' => 'https://github.com/your-username/client-billing',
                'featured' => true,
                'published' => true,
                'sort_order' => 2,
                'completed_at' => '2025',
            ],
            [
                'title' => 'Design System Primitives',
                'slug' => 'design-system-primitives',
                'summary' => 'Accessible, token-driven React component library with zero-flicker light and dark themes.',
                'description' => "A sample frontend architecture project demonstrating modern UI engineering.\n\nKey highlights:\n- Built on Radix UI primitives and Tailwind CSS v4 semantic design tokens.\n- WCAG AA color contrast, keyboard navigation, and accessible form validation.\n- Packaged with interactive documentation and strict TypeScript types.",
                'category' => 'Frontend',
                'tech_stack' => ['React', 'TypeScript', 'Tailwind CSS', 'Radix UI'],
                'live_url' => 'https://example.com/ui-kit',
                'repo_url' => 'https://github.com/your-username/design-system',
                'featured' => true,
                'published' => true,
                'sort_order' => 3,
                'completed_at' => '2025',
            ],
            [
                'title' => 'HTTP Security Shield',
                'slug' => 'http-security-shield',
                'summary' => 'Zero-dependency Laravel middleware package for security headers and adaptive rate limiting.',
                'description' => "A sample backend package showcasing security-first engineering.\n\nKey highlights:\n- Enforces baseline HTTP hardening headers across all web responses.\n- Configurable per-route rate limiters with clean Retry-After responses.\n- Ships with automated test assertions for CI pipelines.",
                'category' => 'Backend',
                'tech_stack' => ['PHP', 'Laravel', 'PHPUnit', 'Security'],
                'live_url' => null,
                'repo_url' => 'https://github.com/your-username/http-security-shield',
                'featured' => false,
                'published' => true,
                'sort_order' => 4,
                'completed_at' => '2025',
            ],
        ];

        foreach ($projects as $project) {
            Project::query()->firstOrCreate(
                ['slug' => $project['slug']],
                $project
            );
        }

        if (ContactMessage::query()->count() === 0) {
            ContactMessage::create([
                'name' => 'Sample Inquiry',
                'email' => 'client@example.com',
                'subject' => 'Welcome to your Contact Inbox',
                'message' => 'Messages submitted through your public portfolio contact form will appear here. You can mark them as read, archive them, reply via email, or delete them.',
                'status' => ContactMessage::STATUS_UNREAD,
            ]);
        }

        if (Certification::query()->count() === 0) {
            Certification::create([
                'title' => 'Cloud Architecture Professional',
                'type' => Certification::TYPE_CERTIFICATION,
                'category' => 'Cloud & DevOps',
                'issuer' => 'Sample Cloud Institute',
                'issued_at' => '2026',
                'credential_id' => 'CERT-2026-001',
                'credential_url' => 'https://example.com/verify/cert-2026-001',
                'description' => 'Validated expertise in designing resilient, scalable, and secure cloud-native web applications. Replace or edit this item from Admin > Certifications.',
                'published' => true,
                'sort_order' => 1,
            ]);

            Certification::create([
                'title' => 'Open Source Engineering Award',
                'type' => Certification::TYPE_ACHIEVEMENT,
                'category' => 'Open Source',
                'issuer' => 'Developer Community Summit',
                'issued_at' => '2025',
                'credential_id' => null,
                'credential_url' => null,
                'description' => 'Recognized for building accessible developer tooling and contributing to modern full-stack web ecosystems.',
                'published' => true,
                'sort_order' => 2,
            ]);
        }
    }
}
