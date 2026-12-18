<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/projects', [
            'projects' => Project::query()->ordered()->get(),
        ]);
    }

    public function store(StoreProjectRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['slug'] = $this->resolveUniqueSlug($data['slug'] ?? $data['title']);
        $data['tech_stack'] = array_values(array_filter(array_map('trim', $data['tech_stack'] ?? [])));
        $data['screenshots'] = $this->storeUploadedScreenshots($request->file('screenshots', []));

        Project::create($data);

        return back()->with('success', 'Project created successfully.');
    }

    public function update(UpdateProjectRequest $request, Project $project): RedirectResponse
    {
        $data = $request->validated();
        $data['slug'] = $this->resolveUniqueSlug($data['slug'] ?? $data['title'], $project->id);
        $data['tech_stack'] = array_values(array_filter(array_map('trim', $data['tech_stack'] ?? [])));

        $previousScreenshots = $project->screenshots ?? [];
        $keptScreenshots = $request->has('existing_screenshots')
            ? array_values(array_intersect($previousScreenshots, $data['existing_screenshots'] ?? []))
            : $previousScreenshots;

        $removedScreenshots = array_diff($previousScreenshots, $keptScreenshots);
        $this->deleteStoredScreenshots($removedScreenshots);

        $uploadedScreenshots = $this->storeUploadedScreenshots($request->file('screenshots', []));
        $data['screenshots'] = array_slice(array_values(array_merge($keptScreenshots, $uploadedScreenshots)), 0, 8);
        unset($data['existing_screenshots']);

        $project->update($data);

        return back()->with('success', 'Project updated successfully.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $this->deleteStoredScreenshots($project->screenshots ?? []);
        $project->delete();

        return back()->with('success', 'Project deleted.');
    }

    /**
     * @param  array<int, UploadedFile>  $files
     * @return array<int, string>
     */
    private function storeUploadedScreenshots(array $files): array
    {
        $stored = [];

        foreach ($files as $file) {
            if ($file instanceof UploadedFile && $file->isValid()) {
                $path = $file->store('projects/screenshots', 'public');
                if ($path) {
                    $stored[] = '/storage/'.$path;
                }
            }
        }

        return $stored;
    }

    /**
     * @param  array<int, string>  $urls
     */
    private function deleteStoredScreenshots(array $urls): void
    {
        foreach ($urls as $url) {
            if (is_string($url) && str_starts_with($url, '/storage/projects/screenshots/')) {
                $relativePath = Str::after($url, '/storage/');
                Storage::disk('public')->delete($relativePath);
            }
        }
    }

    private function resolveUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source) ?: 'project';
        $slug = $base;
        $counter = 2;

        while (
            Project::query()
                ->where('slug', $slug)
                ->when($ignoreId !== null, fn ($query) => $query->whereKeyNot($ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
