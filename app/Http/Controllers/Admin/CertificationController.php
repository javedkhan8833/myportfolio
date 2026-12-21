<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCertificationRequest;
use App\Http\Requests\UpdateCertificationRequest;
use App\Models\Certification;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CertificationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/certifications', [
            'certifications' => Certification::query()->ordered()->get(),
        ]);
    }

    public function store(StoreCertificationRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['certificate_file'] = $this->storeUploadedFile($request->file('certificate_file'));

        Certification::create($data);

        return back()->with('success', 'Certification / achievement added successfully.');
    }

    public function update(UpdateCertificationRequest $request, Certification $certification): RedirectResponse
    {
        $data = $request->validated();
        $removeFile = (bool) ($data['remove_certificate_file'] ?? false);
        unset($data['remove_certificate_file']);

        $uploadedFile = $request->file('certificate_file');

        if ($uploadedFile instanceof UploadedFile && $uploadedFile->isValid()) {
            $this->deleteStoredFile($certification->certificate_file);
            $data['certificate_file'] = $this->storeUploadedFile($uploadedFile);
        } elseif ($removeFile) {
            $this->deleteStoredFile($certification->certificate_file);
            $data['certificate_file'] = null;
        } else {
            unset($data['certificate_file']);
        }

        $certification->update($data);

        return back()->with('success', 'Certification / achievement updated successfully.');
    }

    public function destroy(Certification $certification): RedirectResponse
    {
        $this->deleteStoredFile($certification->certificate_file);
        $certification->delete();

        return back()->with('success', 'Certification / achievement deleted.');
    }

    private function storeUploadedFile(?UploadedFile $file): ?string
    {
        if (! $file || ! $file->isValid()) {
            return null;
        }

        $path = $file->store('certifications', 'public');

        return $path ? '/storage/'.$path : null;
    }

    private function deleteStoredFile(?string $url): void
    {
        if ($url && str_starts_with($url, '/storage/certifications/')) {
            Storage::disk('public')->delete(Str::after($url, '/storage/'));
        }
    }
}
