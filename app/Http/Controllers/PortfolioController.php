<?php

namespace App\Http\Controllers;

use App\Models\Certification;
use App\Models\ProfileSetting;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function index(): Response
    {
        $projects = Project::query()
            ->published()
            ->ordered()
            ->get();

        $categories = $projects
            ->pluck('category')
            ->filter()
            ->unique()
            ->values();

        $certifications = Certification::query()
            ->published()
            ->ordered()
            ->get();

        return Inertia::render('portfolio/home', [
            'profile' => ProfileSetting::current(),
            'projects' => $projects,
            'categories' => $categories,
            'certifications' => $certifications,
        ]);
    }

    public function show(Project $project): Response
    {
        abort_unless($project->published, 404);

        $relatedProjects = Project::query()
            ->published()
            ->whereKeyNot($project->getKey())
            ->ordered()
            ->limit(3)
            ->get();

        return Inertia::render('portfolio/project-show', [
            'profile' => ProfileSetting::current(),
            'project' => $project,
            'relatedProjects' => $relatedProjects,
        ]);
    }
}
