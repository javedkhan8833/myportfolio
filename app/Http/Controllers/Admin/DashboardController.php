<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Models\ContactMessage;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('dashboard', [
            'stats' => [
                'totalProjects' => Project::count(),
                'publishedProjects' => Project::where('published', true)->count(),
                'featuredProjects' => Project::where('featured', true)->count(),
                'totalCertifications' => Certification::count(),
                'totalMessages' => ContactMessage::count(),
                'unreadMessages' => ContactMessage::where('status', ContactMessage::STATUS_UNREAD)->count(),
            ],
            'recentMessages' => ContactMessage::query()
                ->latest()
                ->limit(5)
                ->get(),
            'recentProjects' => Project::query()
                ->ordered()
                ->limit(5)
                ->get(),
        ]);
    }
}
