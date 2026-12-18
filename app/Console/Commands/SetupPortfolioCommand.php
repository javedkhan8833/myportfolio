<?php

namespace App\Console\Commands;

use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class SetupPortfolioCommand extends Command
{
    protected $signature = 'portfolio:setup
        {--name= : Portfolio owner full name}
        {--role= : Role or title (e.g. Full-Stack Engineer)}
        {--email= : Public contact email and default admin email}
        {--password= : Admin login password}
        {--site= : Site / brand name}
        {--accent= : Accent color (indigo, violet, emerald, amber, rose, sky)}
        {--clear-samples : Remove sample demo projects}';

    protected $description = 'Configure this portfolio for a new owner (admin credentials, branding, and contact details)';

    public function handle(): int
    {
        $this->info('Portfolio Quick Setup');
        $this->line('Configure your admin login and public portfolio identity. You can edit everything later in /admin/portfolio-profile.');
        $this->newLine();

        $current = ProfileSetting::current();

        $fullName = $this->option('name') ?: $this->ask('Your full name', $current->full_name ?: 'Your Name');
        $roleTitle = $this->option('role') ?: $this->ask('Your role / title', $current->role_title ?: 'Full-Stack Software Engineer');
        $siteName = $this->option('site') ?: $this->ask('Site / brand name', $current->site_name ?: "{$fullName} — Portfolio");
        $email = $this->option('email') ?: $this->ask('Your email (used for admin login & public contact)', $current->email ?: 'hello@example.com');

        $accent = $this->option('accent');
        if (! $accent || ! in_array($accent, ProfileSetting::ACCENT_COLORS, true)) {
            $accent = $this->choice(
                'Choose your brand accent color',
                ProfileSetting::ACCENT_COLORS,
                array_search($current->accent_color ?: 'indigo', ProfileSetting::ACCENT_COLORS, true) ?: 0
            );
        }

        $password = $this->option('password');
        if (! $password) {
            $password = $this->secret('Admin password (leave blank to keep existing or default "password")') ?: 'password';
        }

        User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => $fullName,
                'password' => Hash::make($password),
                'email_verified_at' => now(),
            ]
        );

        $profile = ProfileSetting::query()->first();
        $payload = [
            'site_name' => $siteName,
            'full_name' => $fullName,
            'role_title' => $roleTitle,
            'accent_color' => $accent,
            'email' => $email,
            'headline' => $profile?->headline ?: config('portfolio.defaults.headline'),
            'bio' => $profile?->bio ?: config('portfolio.defaults.bio'),
            'location' => $profile?->location ?: config('portfolio.defaults.location'),
            'availability_status' => $profile?->availability_status ?: config('portfolio.defaults.availability_status'),
            'skills' => $profile?->skills ?: $current->skills,
            'stats' => $profile?->stats ?: $current->stats,
            'services' => $profile?->services ?: $current->services,
            'footer_text' => $profile?->footer_text ?: config('portfolio.defaults.footer_text'),
        ];

        if ($profile) {
            $profile->update($payload);
        } else {
            ProfileSetting::create($payload);
        }

        if ($this->option('clear-samples')) {
            Project::query()->delete();
            $this->warn('Cleared existing sample projects.');
        }

        $this->newLine();
        $this->info("Portfolio configured for {$fullName}!");
        $this->line("Admin login: /login ({$email})");

        return self::SUCCESS;
    }
}
