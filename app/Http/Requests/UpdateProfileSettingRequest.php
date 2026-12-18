<?php

namespace App\Http\Requests;

use App\Models\ProfileSetting;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProfileSettingRequest extends FormRequest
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
        return [
            'site_name' => ['required', 'string', 'max:120'],
            'full_name' => ['required', 'string', 'max:120'],
            'role_title' => ['nullable', 'string', 'max:120'],
            'avatar_url' => ['nullable', 'url:http,https', 'max:255'],
            'accent_color' => ['required', 'string', Rule::in(ProfileSetting::ACCENT_COLORS)],
            'headline' => ['required', 'string', 'max:180'],
            'bio' => ['required', 'string', 'max:3000'],
            'location' => ['nullable', 'string', 'max:120'],
            'availability_status' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:180'],
            'phone' => ['nullable', 'string', 'max:40'],
            'github_url' => ['nullable', 'url:http,https', 'max:255'],
            'linkedin_url' => ['nullable', 'url:http,https', 'max:255'],
            'x_url' => ['nullable', 'url:http,https', 'max:255'],
            'website_url' => ['nullable', 'url:http,https', 'max:255'],
            'resume_url' => ['nullable', 'url:http,https', 'max:255'],
            'skills' => ['nullable', 'array', 'max:30'],
            'skills.*' => ['string', 'max:40'],
            'stats' => ['nullable', 'array', 'max:4'],
            'stats.*.value' => ['required_with:stats', 'string', 'max:24'],
            'stats.*.label' => ['required_with:stats', 'string', 'max:60'],
            'services' => ['nullable', 'array', 'max:6'],
            'services.*.title' => ['required_with:services', 'string', 'max:80'],
            'services.*.description' => ['required_with:services', 'string', 'max:300'],
            'footer_text' => ['nullable', 'string', 'max:200'],
        ];
    }
}
