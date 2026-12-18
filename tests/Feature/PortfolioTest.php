<?php

namespace Tests\Feature;

use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PortfolioTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_published_projects_and_security_headers(): void
    {
        Project::create([
            'title' => 'Published App',
            'slug' => 'published-app',
            'summary' => 'Visible project summary.',
            'description' => 'Full project description.',
            'category' => 'Full-Stack',
            'tech_stack' => ['Laravel', 'React'],
            'featured' => true,
            'published' => true,
            'sort_order' => 1,
        ]);

        Project::create([
            'title' => 'Draft App',
            'slug' => 'draft-app',
            'summary' => 'Hidden draft.',
            'description' => 'Not ready yet.',
            'category' => 'Backend',
            'published' => false,
            'sort_order' => 2,
        ]);

        $response = $this->get(route('home'));

        $response->assertOk();
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

        $response->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/home')
            ->has('projects', 1)
            ->where('projects.0.slug', 'published-app')
        );
    }

    public function test_project_detail_page_shows_published_and_hides_draft(): void
    {
        $published = Project::create([
            'title' => 'Public Case Study',
            'slug' => 'public-case-study',
            'summary' => 'Case study summary.',
            'description' => 'Detailed description.',
            'category' => 'Frontend',
            'published' => true,
        ]);

        $draft = Project::create([
            'title' => 'Secret Draft',
            'slug' => 'secret-draft',
            'summary' => 'Draft summary.',
            'description' => 'Draft body.',
            'category' => 'Frontend',
            'published' => false,
        ]);

        $this->get(route('projects.show', $published->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('portfolio/project-show')
                ->where('project.slug', 'public-case-study')
            );

        $this->get(route('projects.show', $draft->slug))->assertNotFound();
    }

    public function test_contact_form_stores_valid_message(): void
    {
        $response = $this->from(route('home'))->post(route('contact.store'), [
            'name' => 'Sam Rivera',
            'email' => 'sam@example.com',
            'subject' => 'Collaboration inquiry',
            'message' => 'Hello, I would love to discuss a new Laravel and React project.',
            'hp_field' => '',
        ]);

        $response->assertRedirect(route('home'));
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Sam Rivera',
            'email' => 'sam@example.com',
            'subject' => 'Collaboration inquiry',
            'status' => 'unread',
        ]);
    }

    public function test_contact_form_rejects_honeypot_spam(): void
    {
        $response = $this->from(route('home'))->post(route('contact.store'), [
            'name' => 'Spam Bot',
            'email' => 'bot@spam.example',
            'subject' => 'Buy now',
            'message' => 'This is automated spam content targeting forms.',
            'hp_field' => 'https://spam.example',
        ]);

        $response->assertSessionHasErrors('hp_field');
        $this->assertDatabaseCount('contact_messages', 0);
    }
}
