<?php

namespace App\Http\Requests;

use App\Models\Project;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        /** @var Project|null $project */
        $project = $this->route('project');

        return [
            'title' => ['required', 'string', 'max:160'],
            'slug' => [
                'nullable',
                'string',
                'max:180',
                'alpha_dash',
                Rule::unique('projects', 'slug')->ignore($project?->id),
            ],
            'summary' => ['required', 'string', 'max:320'],
            'description' => ['required', 'string', 'max:10000'],
            'category' => ['required', 'string', 'max:60'],
            'tech_stack' => ['nullable', 'array', 'max:20'],
            'tech_stack.*' => ['string', 'max:40'],
            'live_url' => ['nullable', 'url:http,https', 'max:255'],
            'repo_url' => ['nullable', 'url:http,https', 'max:255'],
            'image_url' => ['nullable', 'url:http,https', 'max:255'],
            'existing_screenshots' => ['nullable', 'array', 'max:8'],
            'existing_screenshots.*' => ['string', 'max:255'],
            'screenshots' => ['nullable', 'array', 'max:8'],
            'screenshots.*' => ['image', 'mimes:jpg,jpeg,png,webp,gif', 'max:5120'],
            'featured' => ['boolean'],
            'published' => ['boolean'],
            'sort_order' => ['integer', 'min:0', 'max:9999'],
            'completed_at' => ['nullable', 'string', 'max:32'],
        ];
    }
}
