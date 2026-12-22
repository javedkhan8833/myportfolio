<?php

namespace Tests\Feature;

use App\Models\Certification;
use App\Models\ContactMessage;
use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\TestCase;

class AdminPortfolioTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_cannot_access_admin_routes(): void
    {
        $this->get(route('admin.projects.index'))->assertRedirect(route('login'));
        $this->get(route('admin.certifications.index'))->assertRedirect(route('login'));
        $this->get(route('admin.messages.index'))->assertRedirect(route('login'));
        $this->get(route('admin.portfolio-profile.edit'))->assertRedirect(route('login'));
    }

    public function test_authenticated_admin_can_crud_projects(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->post(route('admin.projects.store'), [
                'title' => 'New Portfolio Project',
                'summary' => 'A concise summary for the project.',
                'description' => 'Detailed case study overview.',
                'category' => 'Full-Stack',
                'tech_stack' => ['Laravel', 'React'],
                'live_url' => 'https://example.com',
                'repo_url' => 'https://github.com/example/project',
                'featured' => true,
                'published' => true,
                'sort_order' => 1,
                'completed_at' => '2026',
            ])
            ->assertRedirect();

        $project = Project::where('title', 'New Portfolio Project')->firstOrFail();

        $this->actingAs($user)
            ->put(route('admin.projects.update', $project->slug), [
                'title' => 'Updated Portfolio Project',
                'slug' => $project->slug,
                'summary' => 'Updated summary.',
                'description' => 'Updated description.',
                'category' => 'Frontend',
                'tech_stack' => ['React', 'TypeScript'],
                'featured' => false,
                'published' => true,
                'sort_order' => 2,
                'completed_at' => '2026',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('projects', [
            'id' => $project->id,
            'title' => 'Updated Portfolio Project',
            'category' => 'Frontend',
        ]);

        $this->actingAs($user)
            ->delete(route('admin.projects.destroy', $project->slug))
            ->assertRedirect();

        $this->assertDatabaseMissing('projects', ['id' => $project->id]);
    }

    public function test_authenticated_admin_can_triage_contact_messages_and_update_profile(): void
    {
        $user = User::factory()->create();

        $message = ContactMessage::create([
            'name' => 'Taylor Chen',
            'email' => 'taylor@example.com',
            'subject' => 'Consulting request',
            'message' => 'Would you be available to advise on our Laravel architecture?',
            'status' => ContactMessage::STATUS_UNREAD,
        ]);

        $this->actingAs($user)
            ->patch(route('admin.messages.update', $message), [
                'status' => ContactMessage::STATUS_READ,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('contact_messages', [
            'id' => $message->id,
            'status' => ContactMessage::STATUS_READ,
        ]);

        $this->actingAs($user)
            ->put(route('admin.portfolio-profile.update'), [
                'site_name' => 'Jordan Studio',
                'full_name' => 'Jordan Taylor',
                'role_title' => 'Principal Engineer',
                'accent_color' => 'emerald',
                'headline' => 'Staff Full-Stack Engineer',
                'bio' => 'Building clean web applications with Laravel and React.',
                'location' => 'Remote',
                'availability_status' => 'Open to consulting',
                'email' => 'jordan@example.com',
                'skills' => ['Laravel', 'React', 'TypeScript'],
                'stats' => [
                    ['value' => '8+', 'label' => 'Years Experience'],
                ],
                'services' => [
                    ['title' => 'Architecture', 'description' => 'Scalable Laravel + React systems.'],
                ],
                'footer_text' => 'Custom footer tagline.',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('profile_settings', [
            'site_name' => 'Jordan Studio',
            'accent_color' => 'emerald',
            'email' => 'jordan@example.com',
            'headline' => 'Staff Full-Stack Engineer',
        ]);
    }

    public function test_portfolio_setup_command_configures_new_owner(): void
    {
        $this->artisan('portfolio:setup', [
            '--name' => 'Taylor Brooks',
            '--role' => 'Product Engineer',
            '--site' => 'Taylor Brooks Portfolio',
            '--email' => 'taylor@brooks.dev',
            '--password' => 'secret1234',
            '--accent' => 'violet',
        ])->assertExitCode(0);

        $this->assertDatabaseHas('users', [
            'email' => 'taylor@brooks.dev',
            'name' => 'Taylor Brooks',
        ]);

        $this->assertDatabaseHas('profile_settings', [
            'site_name' => 'Taylor Brooks Portfolio',
            'full_name' => 'Taylor Brooks',
            'accent_color' => 'violet',
            'email' => 'taylor@brooks.dev',
        ]);
    }

    public function test_authenticated_admin_can_upload_update_and_cleanup_project_screenshots(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();

        $shot1 = UploadedFile::fake()->image('dashboard-ui.png', 1200, 800);
        $shot2 = UploadedFile::fake()->image('mobile-ui.png', 800, 1200);

        $this->actingAs($user)
            ->post(route('admin.projects.store'), [
                'title' => 'Visual Showcase App',
                'summary' => 'App with uploaded UI screenshots.',
                'description' => 'Full UI walkthrough.',
                'category' => 'Full-Stack',
                'screenshots' => [$shot1, $shot2],
                'published' => true,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $project = Project::where('title', 'Visual Showcase App')->firstOrFail();
        $this->assertCount(2, $project->screenshots);

        $firstPath = Str::after($project->screenshots[0], '/storage/');
        $secondPath = Str::after($project->screenshots[1], '/storage/');
        Storage::disk('public')->assertExists($firstPath);
        Storage::disk('public')->assertExists($secondPath);

        // Keep only the first screenshot and add a third one
        $shot3 = UploadedFile::fake()->image('settings-ui.png', 1200, 800);

        $this->actingAs($user)
            ->put(route('admin.projects.update', $project->slug), [
                'title' => 'Visual Showcase App',
                'slug' => $project->slug,
                'summary' => 'App with updated UI screenshots.',
                'description' => 'Full UI walkthrough.',
                'category' => 'Full-Stack',
                'existing_screenshots' => [$project->screenshots[0]],
                'screenshots' => [$shot3],
                'published' => true,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $project->refresh();
        $this->assertCount(2, $project->screenshots);
        Storage::disk('public')->assertExists($firstPath);
        Storage::disk('public')->assertMissing($secondPath);

        $thirdPath = Str::after($project->screenshots[1], '/storage/');
        Storage::disk('public')->assertExists($thirdPath);

        // Deleting project cleans up remaining screenshots
        $this->actingAs($user)
            ->delete(route('admin.projects.destroy', $project->slug))
            ->assertRedirect();

        Storage::disk('public')->assertMissing($firstPath);
        Storage::disk('public')->assertMissing($thirdPath);
    }

    public function test_authenticated_admin_can_crud_certifications_with_file_upload_and_cleanup(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();

        $certImage = UploadedFile::fake()->image('aws-cert.png', 1400, 900);

        $this->actingAs($user)
            ->post(route('admin.certifications.store'), [
                'title' => 'AWS Certified Developer',
                'type' => Certification::TYPE_CERTIFICATION,
                'category' => 'Cloud & DevOps',
                'issuer' => 'AWS',
                'issued_at' => '2026',
                'credential_id' => 'AWS-DEV-99',
                'credential_url' => 'https://example.com/verify/aws-dev-99',
                'description' => 'Cloud development credential.',
                'certificate_file' => $certImage,
                'published' => true,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $certification = Certification::where('title', 'AWS Certified Developer')->firstOrFail();
        $this->assertSame('Cloud & DevOps', $certification->category);
        $this->assertNotNull($certification->certificate_file);
        $storedPath = Str::after($certification->certificate_file, '/storage/');
        Storage::disk('public')->assertExists($storedPath);

        // Replace with a PDF certificate
        $certPdf = UploadedFile::fake()->create('award.pdf', 200, 'application/pdf');

        $this->actingAs($user)
            ->put(route('admin.certifications.update', $certification), [
                'title' => 'AWS Certified Developer — Updated',
                'type' => Certification::TYPE_ACHIEVEMENT,
                'category' => 'Security',
                'issuer' => 'AWS',
                'issued_at' => '2026',
                'certificate_file' => $certPdf,
                'published' => true,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $certification->refresh();
        $this->assertSame('Security', $certification->category);
        Storage::disk('public')->assertMissing($storedPath);
        $pdfPath = Str::after($certification->certificate_file, '/storage/');
        Storage::disk('public')->assertExists($pdfPath);

        // Delete removes stored file
        $this->actingAs($user)
            ->delete(route('admin.certifications.destroy', $certification))
            ->assertRedirect();

        Storage::disk('public')->assertMissing($pdfPath);
        $this->assertDatabaseMissing('certifications', ['id' => $certification->id]);
    }
}
