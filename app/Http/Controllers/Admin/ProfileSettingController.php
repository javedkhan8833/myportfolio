<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateProfileSettingRequest;
use App\Models\ProfileSetting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ProfileSettingController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('admin/profile-settings', [
            'profile' => ProfileSetting::current(),
            'accentColors' => ProfileSetting::ACCENT_COLORS,
        ]);
    }

    public function update(UpdateProfileSettingRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['skills'] = array_values(array_filter(array_map('trim', $data['skills'] ?? [])));
        $data['stats'] = array_values(array_filter($data['stats'] ?? [], fn (array $item) => trim($item['value'] ?? '') !== '' && trim($item['label'] ?? '') !== ''));
        $data['services'] = array_values(array_filter($data['services'] ?? [], fn (array $item) => trim($item['title'] ?? '') !== '' && trim($item['description'] ?? '') !== ''));

        $profile = ProfileSetting::query()->first();

        if ($profile) {
            $profile->update($data);
        } else {
            ProfileSetting::create($data);
        }

        return back()->with('success', 'Portfolio profile, branding, and contact details updated.');
    }
}
